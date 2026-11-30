import { prisma } from "@/lib/prisma";
import { queryCatalogProducts } from "@/lib/data/serverCatalog";
import { MatchedProduct } from "./types";

/**
 * Retrieves relevant verified products from the Partsly database based on the user's intent or query keywords.
 */
export async function retrieveCatalogContext(query: string): Promise<{
  catalogPromptText: string;
  matchedProducts: MatchedProduct[];
}> {
  if (!query || typeof query !== "string") {
    return { catalogPromptText: "No specific catalog items requested.", matchedProducts: [] };
  }

  const cleanQuery = query.toLowerCase().trim();

  // Extract core technical search keywords
  const stopWords = ["want", "need", "build", "project", "how", "what", "where", "with", "this", "that", "from", "for", "please"];
  const keywords = cleanQuery
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !stopWords.includes(w));

  try {
    // 1. Fetch matching products from Prisma DB
    const dbProducts = await prisma.product.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: "insensitive" } },
          { description: { contains: query, mode: "insensitive" } },
          { category: { name: { contains: query, mode: "insensitive" } } },
          { category: { slug: { contains: query, mode: "insensitive" } } },
          { brand: { name: { contains: query, mode: "insensitive" } } },
        ],
      },
      include: {
        brand: true,
        category: true,
        variants: {
          include: {
            inventory: true,
          },
        },
      },
      take: 8,
    });

    // If query was specific (e.g. "esp32", "arduino", "relay") but OR failed due to exact phrasing, perform keyword matching
    let finalProducts = dbProducts;
    if (finalProducts.length === 0 && keywords.length > 0) {
      finalProducts = await prisma.product.findMany({
        where: {
          OR: keywords.map((kw) => ({
            name: { contains: kw, mode: "insensitive" },
          })),
        },
        include: {
          brand: true,
          category: true,
          variants: {
            include: {
              inventory: true,
            },
          },
        },
        take: 6,
      });
    }

    // Also check ProjectKits
    const kits = await prisma.projectKit.findMany({
      where: {
        OR: [
          { title: { contains: query, mode: "insensitive" } },
          { description: { contains: query, mode: "insensitive" } },
        ],
      },
      take: 3,
    });

    const matchedProducts: MatchedProduct[] = [];

    finalProducts.forEach((p) => {
      const firstVariant = p.variants[0];
      if (!firstVariant) return;

      const price = Number(firstVariant.price);
      const mrp = Number(firstVariant.mrp);
      const stock = firstVariant.inventory?.available ?? 10;
      const imagesArr = Array.isArray(p.images) ? p.images : [];
      const image = String(imagesArr[0] || "/logo-icon.png");

      matchedProducts.push({
        id: p.id,
        name: p.name,
        slug: p.slug,
        price,
        mrp,
        stock,
        sku: firstVariant.sku,
        brand: p.brand.name,
        category: p.category.name,
        image,
        isAvailable: stock > 0,
      });
    });

    if (matchedProducts.length === 0) {
      const staticRes = queryCatalogProducts({ q: query, limit: 8 });
      staticRes.products.forEach((p) => {
        const v = p.variants[0];
        if (!v) return;
        matchedProducts.push({
          id: p.id,
          name: p.name,
          slug: p.slug,
          price: v.price,
          mrp: v.mrp,
          stock: v.stock,
          sku: v.sku,
          brand: p.brand,
          category: p.category,
          image: p.images[0] || "/logo-icon.png",
          isAvailable: v.stock > 0,
        });
      });
    }

    // Format prompt context for LLM
    let catalogPromptText = "";

    if (matchedProducts.length > 0) {
      catalogPromptText += "\n\nVERIFIED PARTSLY CATALOG ITEMS CURRENTLY IN STOCK:\n";
      matchedProducts.forEach((mp) => {
        catalogPromptText += `- Product Name: ${mp.name}\n  SKU: ${mp.sku}\n  Price: ₹${mp.price} (MRP: ₹${mp.mrp})\n  Stock Status: ${mp.isAvailable ? `In Stock (${mp.stock} units ready at campus hub)` : "Out of Stock"}\n  Category: ${mp.category} | Brand: ${mp.brand}\n  Product URL: /products/${mp.slug}\n\n`;
      });
    }

    if (kits.length > 0) {
      catalogPromptText += "VERIFIED PARTSLY TURNKEY PROJECT KITS:\n";
      kits.forEach((k) => {
        catalogPromptText += `- Turnkey Kit: ${k.title}\n  Price: ₹${k.price}\n  Includes: ${k.description}\n  Kit URL: /projects/${k.slug}\n\n`;
      });
    }

    if (matchedProducts.length === 0 && kits.length === 0) {
      catalogPromptText = "\n\nPARTSLY CATALOG SEARCH RESULT: No direct product matches were found in the current Partsly database for this specific query. If the user needs rare ICs or components, advise them to use Partsly's Custom Sourcing Service (/services/component-sourcing).\n";
    }

    return { catalogPromptText, matchedProducts };
  } catch (error) {
    console.warn("Prisma error in AI retrieval, using static catalog:", error);
    try {
      const staticRes = queryCatalogProducts({ q: query, limit: 8 });
      const matchedProducts: MatchedProduct[] = [];
      let catalogPromptText = "\n\nVERIFIED PARTSLY CATALOG ITEMS CURRENTLY IN STOCK:\n";
      staticRes.products.forEach((p) => {
        const v = p.variants[0];
        if (!v) return;
        matchedProducts.push({
          id: p.id,
          name: p.name,
          slug: p.slug,
          price: v.price,
          mrp: v.mrp,
          stock: v.stock,
          sku: v.sku,
          brand: p.brand,
          category: p.category,
          image: p.images[0] || "/logo-icon.png",
          isAvailable: v.stock > 0,
        });
        catalogPromptText += `- Product Name: ${p.name}\n  SKU: ${v.sku}\n  Price: ₹${v.price} (MRP: ₹${v.mrp})\n  Stock Status: ${v.stock > 0 ? `In Stock (${v.stock} units ready at campus hub)` : "Out of Stock"}\n  Category: ${p.category} | Brand: ${p.brand}\n  Product URL: /products/${p.slug}\n\n`;
      });
      return { catalogPromptText, matchedProducts };
    } catch {
      return { catalogPromptText: "Catalog retrieval temporarily unavailable.", matchedProducts: [] };
    }
  }
}
