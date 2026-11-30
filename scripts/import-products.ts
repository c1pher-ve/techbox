/**
 * Bulk Product Importer for Partsly (4,846+ Products)
 *
 * Usage:
 *   npx tsx scripts/import-products.ts --file data/products.csv
 *   npx tsx scripts/import-products.ts --file data/products.tsv --replace
 *   npx tsx scripts/import-products.ts --file data/products.csv --variants data/variants.csv --replace
 *
 * Flags:
 *   --file <path>      Path to main products CSV or TSV file (default: data/products.csv)
 *   --variants <path>  Optional path to variants/prices CSV/TSV joined by Handle or Product ID
 *   --replace          Delete unreferenced old products (and set stock=0 on any referenced in past orders)
 *   --dry-run          Parse and validate without writing to the database
 */

import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

/**
 * RFC-4180 compliant delimiter-separated parser supporting quoted multi-line fields.
 */
function parseDelimited(content: string, delimiter: string): Record<string, string>[] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = "";
  let inQuotes = false;

  // Strip UTF-8 BOM if present
  const clean = content.charCodeAt(0) === 0xfeff ? content.slice(1) : content;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        currentField += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        currentField += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === delimiter) {
        currentRow.push(currentField.trim());
        currentField = "";
      } else if (ch === "\r" && next === "\n") {
        currentRow.push(currentField.trim());
        rows.push(currentRow);
        currentRow = [];
        currentField = "";
        i++;
      } else if (ch === "\n" || ch === "\r") {
        currentRow.push(currentField.trim());
        rows.push(currentRow);
        currentRow = [];
        currentField = "";
      } else {
        currentField += ch;
      }
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    rows.push(currentRow);
  }

  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.trim());
  const records: Record<string, string>[] = [];

  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    if (row.length === 1 && row[0] === "") continue;
    const obj: Record<string, string> = {};
    for (let c = 0; c < headers.length; c++) {
      obj[headers[c]] = row[c] ?? "";
    }
    records.push(obj);
  }

  return records;
}

function detectDelimiter(content: string): string {
  const firstLine = content.split(/\r?\n/, 1)[0] || "";
  const tabs = (firstLine.match(/\t/g) || []).length;
  const commas = (firstLine.match(/,/g) || []).length;
  return tabs >= commas ? "\t" : ",";
}

function parseDateSafe(val: string | undefined): Date | undefined {
  if (!val || !val.trim()) return undefined;
  const d = new Date(val.trim());
  return Number.isNaN(d.getTime()) ? undefined : d;
}

function parseImages(mainImage: string, allImagesRaw: string): string[] {
  const urls: string[] = [];
  const seen = new Set<string>();

  const pushUrl = (u: string) => {
    const trimmed = u.trim();
    if (!trimmed || !/^https?:\/\//i.test(trimmed)) return;
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      urls.push(trimmed);
    }
  };

  if (mainImage) pushUrl(mainImage);
  if (allImagesRaw) {
    for (const part of allImagesRaw.split("|")) {
      pushUrl(part);
    }
  }

  return urls;
}

function splitDescriptionAndFeatures(rawDesc: string): {
  description: string;
  details: string;
  features: string[];
} {
  const text = (rawDesc || "").replace(/\r\n/g, "\n").trim();
  if (!text) {
    return { description: "Electronic component / hardware module.", details: "", features: [] };
  }

  const featuresIdx = text.search(/\n\s*Features\s*:/i);
  let summary = text;
  let features: string[] = [];

  if (featuresIdx !== -1) {
    summary = text.slice(0, featuresIdx).trim();
    const featuresBlock = text.slice(featuresIdx).replace(/^[\s\S]*?Features\s*:\s*/i, "");
    features = featuresBlock
      .split("\n")
      .map((l) => l.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);
  }

  // First 1-2 sentences or 280 chars for card summary
  const firstPara = summary.split("\n").filter(Boolean).slice(0, 2).join(" ");
  const shortDesc = firstPara.length > 320 ? `${firstPara.slice(0, 317)}...` : firstPara;

  return {
    description: shortDesc || text.slice(0, 300),
    details: text,
    features,
  };
}

function getArg(flag: string): string | undefined {
  const idx = process.argv.indexOf(flag);
  if (idx !== -1 && process.argv[idx + 1] && !process.argv[idx + 1].startsWith("--")) {
    return process.argv[idx + 1];
  }
  return undefined;
}

function hasFlag(flag: string): boolean {
  return process.argv.includes(flag);
}

async function main() {
  const fileArg = getArg("--file") || "data/products.csv";
  const variantsArg = getArg("--variants");
  const shouldReplace = hasFlag("--replace");
  const isDryRun = hasFlag("--dry-run");

  const filePath = path.resolve(process.cwd(), fileArg);
  if (!fs.existsSync(filePath)) {
    console.error(`❌ File not found: ${filePath}`);
    process.exit(1);
  }

  console.log(`📂 Reading ${filePath}...`);
  const raw = fs.readFileSync(filePath, "utf8");
  const delimiter = detectDelimiter(raw);
  const rows = parseDelimited(raw, delimiter);
  console.log(`✅ Parsed ${rows.length} product rows (delimiter: ${delimiter === "\t" ? "TAB" : "COMMA"})`);

  // Optional variants/prices lookup by normalized Product Name (primary), Handle, or Product ID
  const variantMap = new Map<
    string,
    { sku?: string; price: number; mrp: number; stock: number; variantName?: string }[]
  >();

  if (variantsArg) {
    const varPath = path.resolve(process.cwd(), variantsArg);
    if (!fs.existsSync(varPath)) {
      console.error(`❌ Variants file not found: ${varPath}`);
      process.exit(1);
    }
    const vRaw = fs.readFileSync(varPath, "utf8");
    const vRows = parseDelimited(vRaw, detectDelimiter(vRaw));
    for (const vr of vRows) {
      // Join primarily by Product Name (Excel scientific notation corrupts Product IDs)
      const nameKey = (vr["Product Name"] || vr["Title"] || "").trim().toLowerCase();
      const handleKey = (vr["Handle"] || vr["handle"] || "").trim().toLowerCase();
      const key = nameKey || handleKey;
      if (!key) continue;

      const price = parseFloat(vr["Price"] || vr["Variant Price"] || vr["price"] || "0") || 0;
      const mrpRaw = vr["Compare-at Price"] || vr["Compare At Price"] || vr["MRP"] || vr["mrp"] || "";
      const mrp = parseFloat(mrpRaw) || price;

      const qtyRaw = vr["Inventory Quantity"] || vr["Stock"] || vr["Inventory Qty"] || "";
      const availableFlag = (vr["Available"] || "").trim().toUpperCase();
      const parsedQty = parseInt(qtyRaw, 10);
      const stock = Number.isFinite(parsedQty)
        ? Math.max(0, parsedQty)
        : availableFlag === "FALSE"
        ? 0
        : 25;

      const rawVarName = (vr["Variant Name"] || vr["Option 1 Value"] || vr["Option1 Value"] || "").trim();
      const variantName = !rawVarName || rawVarName === "Default Title" ? "Standard" : rawVarName;

      const list = variantMap.get(key) || [];
      list.push({
        sku: (vr["SKU"] || vr["Variant SKU"] || vr["sku"] || "").trim() || undefined,
        price,
        mrp: mrp >= price ? mrp : price,
        stock,
        variantName,
      });
      variantMap.set(key, list);
    }
    console.log(`✅ Loaded variants for ${variantMap.size} products`);
  }

  if (isDryRun) {
    console.log("🧪 Dry run complete. First 2 mapped records:");
    console.log(JSON.stringify(rows.slice(0, 2), null, 2));
    return;
  }

  // 1. Optional cleanup of existing products
  if (shouldReplace) {
    console.log("🧹 Cleaning up previous catalog...");
    // Products referenced in existing orders cannot be hard-deleted due to FK; zero out their stock instead
    const referencedVariants = await prisma.orderItem.findMany({
      where: { variantId: { not: null } },
      select: { variantId: true },
      distinct: ["variantId"],
    });
    const keepVariantIds = new Set(referencedVariants.map((r) => r.variantId!));

    if (keepVariantIds.size > 0) {
      await prisma.inventory.updateMany({
        where: { variantId: { in: Array.from(keepVariantIds) } },
        data: { available: 0 },
      });
    }

    // Delete unreferenced variants & products
    await prisma.productVariant.deleteMany({
      where: { id: { notIn: Array.from(keepVariantIds) } },
    });
    await prisma.product.deleteMany({
      where: { variants: { none: {} } },
    });
    console.log(`✅ Old catalog cleaned (preserved ${keepVariantIds.size} order-referenced variants with 0 stock)`);
  }

  // 2. Pre-create all Categories & Vendors (Brands)
  const categoryCache = new Map<string, string>();
  const brandCache = new Map<string, string>();

  const existingCats = await prisma.category.findMany({ select: { id: true, slug: true } });
  existingCats.forEach((c) => categoryCache.set(c.slug, c.id));

  const existingBrands = await prisma.brand.findMany({ select: { id: true, slug: true } });
  existingBrands.forEach((b) => brandCache.set(b.slug, b.id));

  async function ensureCategory(rawCat: string): Promise<string> {
    const name = rawCat.trim() || "Electronic Components";
    const slug = slugify(name) || "electronic-components";
    if (categoryCache.has(slug)) return categoryCache.get(slug)!;
    const cat = await prisma.category.upsert({
      where: { slug },
      update: {},
      create: { name, slug, description: `${name} for engineering & robotics projects` },
    });
    categoryCache.set(slug, cat.id);
    return cat.id;
  }

  async function ensureBrand(rawVendor: string): Promise<string> {
    const name = rawVendor.trim() || "Partsly";
    const slug = slugify(name) || "partsly";
    if (brandCache.has(slug)) return brandCache.get(slug)!;
    const brand = await prisma.brand.upsert({
      where: { slug },
      update: {},
      create: { name, slug },
    });
    brandCache.set(slug, brand.id);
    return brand.id;
  }

  // 3. Import products in batches
  const seenSlugs = new Set<string>();
  const seenSkus = new Set<string>();
  let imported = 0;
  let skipped = 0;
  let missingPriceCount = 0;

  const BATCH_SIZE = 50;
  for (let i = 0; i < rows.length; i += BATCH_SIZE) {
    const chunk = rows.slice(i, i + BATCH_SIZE);

    await Promise.all(
      chunk.map(async (row, idxInChunk) => {
        const rowNum = i + idxInChunk + 2;
        const name = (row["Product Name"] || row["Title"] || "").trim();
        if (!name) {
          skipped++;
          return;
        }

        const rawHandle = (row["Handle"] || slugify(name)).trim();
        let slug = slugify(rawHandle) || slugify(name);
        if (seenSlugs.has(slug)) {
          slug = `${slug}-${rowNum}`;
        }
        seenSlugs.add(slug);

        const vendor = (row["Vendor"] || "Partsly").trim();
        const categoryName = (row["Category / Product Type"] || row["Type"] || "Electronic Components").trim();
        const tags = (row["Tags"] || "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);

        const createdAt = parseDateSafe(row["Created At"]);
        const updatedAt = parseDateSafe(row["Updated At"]);
        const images = parseImages(row["Main Image URL"] || "", row["All Image URLs"] || "");
        const { description, details, features } = splitDescriptionAndFeatures(row["Description"] || "");

        const [categoryId, brandId] = await Promise.all([
          ensureCategory(categoryName),
          ensureBrand(vendor),
        ]);

        const specs: Record<string, string | string[]> = {
          Vendor: vendor,
          Category: categoryName,
        };
        if (tags.length > 0) specs.Tags = tags;
        if (features.length > 0) specs.Features = features;
        if (row["Product ID"]) specs.ExternalId = row["Product ID"].trim();

        // Determine pricing / variants (match by Product Name first, then Handle)
        const fromVariantsFile =
          variantMap.get(name.toLowerCase()) ||
          variantMap.get(rawHandle.toLowerCase());

        const inlinePrice = parseFloat(row["Price"] || row["Variant Price"] || "0") || 0;
        const inlineMrp = parseFloat(row["MRP"] || row["Compare At Price"] || String(inlinePrice)) || inlinePrice;
        const inlineStock = parseInt(row["Stock"] || row["Inventory"] || "25", 10);
        const inlineSku = (row["SKU"] || `PRT-${slug.toUpperCase().slice(0, 24)}-${rowNum}`).trim();

        const variantsToCreate = fromVariantsFile?.length
          ? fromVariantsFile
          : [
              {
                sku: inlineSku,
                price: inlinePrice,
                mrp: inlineMrp >= inlinePrice ? inlineMrp : inlinePrice,
                stock: Number.isFinite(inlineStock) ? Math.max(0, inlineStock) : 25,
                variantName: "Standard",
              },
            ];

        if (variantsToCreate.every((v) => v.price === 0)) {
          missingPriceCount++;
        }

        const product = await prisma.product.upsert({
          where: { slug },
          update: {
            name,
            brandId,
            categoryId,
            description,
            details,
            specs,
            images,
            ...(updatedAt ? { updatedAt } : {}),
          },
          create: {
            name,
            slug,
            brandId,
            categoryId,
            description,
            details,
            specs,
            images,
            ...(createdAt ? { createdAt } : {}),
            ...(updatedAt ? { updatedAt } : {}),
          },
        });

        for (let vIdx = 0; vIdx < variantsToCreate.length; vIdx++) {
          const v = variantsToCreate[vIdx];
          let sku = v.sku || `PRT-${slug.toUpperCase().slice(0, 20)}-${rowNum}-${vIdx + 1}`;
          if (seenSkus.has(sku)) {
            sku = `${sku}-${rowNum}`;
          }
          seenSkus.add(sku);
          const discount = v.mrp > v.price && v.mrp > 0 ? Math.round(((v.mrp - v.price) / v.mrp) * 100) : 0;

          const dbVar = await prisma.productVariant.upsert({
            where: { sku },
            update: {
              productId: product.id,
              name: v.variantName || "Standard",
              price: v.price,
              mrp: v.mrp,
              discount,
            },
            create: {
              productId: product.id,
              name: v.variantName || "Standard",
              sku,
              price: v.price,
              mrp: v.mrp,
              discount,
            },
          });

          await prisma.inventory.upsert({
            where: { variantId: dbVar.id },
            update: { available: v.stock },
            create: {
              variantId: dbVar.id,
              available: v.stock,
              minThreshold: 5,
            },
          });
        }

        imported++;
      })
    );

    if ((i + BATCH_SIZE) % 500 === 0 || i + BATCH_SIZE >= rows.length) {
      console.log(`⏳ Progress: ${Math.min(i + BATCH_SIZE, rows.length)} / ${rows.length} processed...`);
    }
  }

  console.log(`\n🎉 Import complete!`);
  console.log(`   ✅ Imported / Updated: ${imported}`);
  console.log(`   ⏭️  Skipped (empty):    ${skipped}`);
  if (missingPriceCount > 0) {
    console.log(`   ⚠️  ${missingPriceCount} products had price = 0 (no Price column in file — pass --variants <file> if prices are separate).`);
  }
}

main()
  .catch((err) => {
    console.error("❌ Import failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
