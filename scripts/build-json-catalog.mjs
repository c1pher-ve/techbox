import fs from "node:fs";
import path from "node:path";

function slugify(input) {
  return String(input || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

function parseDelimited(content, delimiter = ",") {
  const rows = [];
  let currentRow = [];
  let currentField = "";
  let inQuotes = false;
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
  return rows
    .slice(1)
    .filter((r) => !(r.length === 1 && r[0] === ""))
    .map((r) => {
      const obj = {};
      for (let c = 0; c < headers.length; c++) {
        obj[headers[c]] = r[c] ?? "";
      }
      return obj;
    });
}

function parseImages(mainImage, allImagesRaw) {
  const urls = [];
  const seen = new Set();
  const pushUrl = (u) => {
    const trimmed = String(u || "").trim();
    if (!trimmed || !/^https?:\/\//i.test(trimmed)) return;
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      urls.push(trimmed);
    }
  };
  if (mainImage) pushUrl(mainImage);
  if (allImagesRaw) {
    for (const part of allImagesRaw.split("|")) pushUrl(part);
  }
  return urls;
}

function splitDescription(rawDesc) {
  const text = (rawDesc || "").replace(/\r\n/g, "\n").trim();
  if (!text) return { description: "Electronic component / hardware module.", details: "", features: [] };

  const featuresIdx = text.search(/\n\s*Features\s*:/i);
  let summary = text;
  let features = [];
  if (featuresIdx !== -1) {
    summary = text.slice(0, featuresIdx).trim();
    const block = text.slice(featuresIdx).replace(/^[\s\S]*?Features\s*:\s*/i, "");
    features = block
      .split("\n")
      .map((l) => l.replace(/^[-•*]\s*/, "").trim())
      .filter(Boolean);
  }
  const firstPara = summary.split("\n").filter(Boolean).slice(0, 2).join(" ");
  const shortDesc = firstPara.length > 260 ? `${firstPara.slice(0, 257)}...` : firstPara;
  return {
    description: shortDesc || text.slice(0, 260),
    details: text,
    features,
  };
}

const pRows = parseDelimited(fs.readFileSync(path.resolve("data/products.csv"), "utf8"), ",");
const vRows = parseDelimited(fs.readFileSync(path.resolve("data/variants.csv"), "utf8"), ",");

const variantMap = new Map();
for (const vr of vRows) {
  const key = (vr["Product Name"] || "").trim().toLowerCase();
  if (!key) continue;
  const price = parseFloat(vr["Price"] || "0") || 0;
  const mrp = parseFloat(vr["Compare-at Price"] || String(price)) || price;
  const qtyRaw = vr["Inventory Quantity"] || "";
  const availableFlag = (vr["Available"] || "").trim().toUpperCase();
  const parsedQty = parseInt(qtyRaw, 10);
  const stock = Number.isFinite(parsedQty) ? Math.max(0, parsedQty) : availableFlag === "FALSE" ? 0 : 25;
  const rawVarName = (vr["Variant Name"] || vr["Option 1 Value"] || "").trim();
  const variantName = !rawVarName || rawVarName === "Default Title" ? "Standard" : rawVarName;
  const list = variantMap.get(key) || [];
  list.push({
    sku: (vr["SKU"] || "").trim(),
    price,
    mrp: mrp >= price ? mrp : price,
    stock,
    variantName,
  });
  variantMap.set(key, list);
}

const seenSlugs = new Set();
const seenSkus = new Set();
const catCounts = new Map();
const brandCounts = new Map();
const products = [];

for (let i = 0; i < pRows.length; i++) {
  const row = pRows[i];
  const name = (row["Product Name"] || "").trim();
  if (!name) continue;

  let slug = slugify(row["Handle"] || name);
  if (seenSlugs.has(slug)) slug = `${slug}-${i + 2}`;
  seenSlugs.add(slug);

  const vendor = (row["Vendor"] || "Partsly").trim();
  const category = (row["Category / Product Type"] || "Electronic Components").trim();
  const categorySlug = slugify(category) || "electronic-components";
  const brandSlug = slugify(vendor) || "partsly";

  catCounts.set(categorySlug, {
    name: category,
    slug: categorySlug,
    count: (catCounts.get(categorySlug)?.count || 0) + 1,
  });
  brandCounts.set(brandSlug, {
    name: vendor,
    slug: brandSlug,
    count: (brandCounts.get(brandSlug)?.count || 0) + 1,
  });

  const tags = (row["Tags"] || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const images = parseImages(row["Main Image URL"] || "", row["All Image URLs"] || "");
  const { description, details, features } = splitDescription(row["Description"] || "");

  const specs = { Vendor: vendor, Category: category };
  if (features.length > 0) specs["Key Features"] = features.slice(0, 6).join(" • ");
  if (tags.length > 0) specs["Tags"] = tags.slice(0, 8).join(", ");

  const rawVariants = variantMap.get(name.toLowerCase()) || [
    { sku: `PRT-${i + 1}`, price: 0, mrp: 0, stock: 0, variantName: "Standard" },
  ];

  const variants = rawVariants.map((v, vIdx) => {
    let sku = v.sku || `PRT-${i + 1}-${vIdx + 1}`;
    if (seenSkus.has(sku)) sku = `${sku}-${i + 2}`;
    seenSkus.add(sku);
    const discount = v.mrp > v.price && v.mrp > 0 ? Math.round(((v.mrp - v.price) / v.mrp) * 100) : 0;
    return {
      id: `var-${slug}-${vIdx + 1}`,
      name: v.variantName,
      sku,
      price: v.price,
      mrp: v.mrp,
      discount,
      stock: v.stock,
    };
  });

  const inStock = variants.some((v) => v.stock > 0);
  products.push({
    id: `prod-${slug}`,
    name,
    slug,
    brand: vendor,
    brandSlug,
    category,
    categorySlug,
    description,
    details,
    specs,
    rating: 4.8,
    reviewCount: 12 + (i % 45),
    isFeatured: inStock && i < 60,
    isBestseller: inStock && i % 5 === 0,
    images,
    variants,
    tags,
    createdAt: row["Created At"] || new Date().toISOString(),
    updatedAt: row["Updated At"] || new Date().toISOString(),
  });
}

const categories = Array.from(catCounts.values())
  .sort((a, b) => b.count - a.count)
  .map((c, idx) => ({ id: `cat-${idx + 1}`, ...c, icon: "Cpu" }));

const brands = Array.from(brandCounts.values())
  .sort((a, b) => b.count - a.count)
  .map((b, idx) => ({ id: `brand-${idx + 1}`, ...b }));

const out = { products, categories, brands };
const outPath = path.resolve("data/catalog-generated.json");
fs.writeFileSync(outPath, JSON.stringify(out), "utf8");
const sizeMb = (fs.statSync(outPath).size / (1024 * 1024)).toFixed(2);
console.log(`✅ Generated ${outPath} (${sizeMb} MB): ${products.length} products, ${categories.length} categories, ${brands.length} brands`);
