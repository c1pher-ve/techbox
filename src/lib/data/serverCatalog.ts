import fs from "node:fs";
import path from "node:path";
import type { Product, Category, Brand } from "./types";

export interface GeneratedCatalogProduct extends Product {
  categorySlug?: string;
  brandSlug?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface CatalogStore {
  products: GeneratedCatalogProduct[];
  bySlug: Map<string, GeneratedCatalogProduct>;
  categories: Category[];
  brands: Brand[];
}

const globalForCatalog = globalThis as unknown as {
  __partslyGeneratedCatalog?: CatalogStore;
};

export function loadGeneratedCatalog(): CatalogStore {
  if (globalForCatalog.__partslyGeneratedCatalog) {
    return globalForCatalog.__partslyGeneratedCatalog;
  }

  const candidatePaths = [
    path.join(process.cwd(), "data", "catalog-generated.json"),
    path.resolve("./data/catalog-generated.json"),
    path.join(__dirname, "..", "..", "..", "data", "catalog-generated.json"),
    path.join(__dirname, "..", "..", "data", "catalog-generated.json"),
    path.join(__dirname, "..", "data", "catalog-generated.json"),
    path.join(__dirname, "data", "catalog-generated.json"),
  ];

  let filePath: string | undefined;
  for (const p of candidatePaths) {
    try {
      if (fs.existsSync(p)) {
        filePath = p;
        break;
      }
    } catch {
      // ignore
    }
  }

  if (!filePath) {
    console.warn("Could not find catalog-generated.json in candidate paths:", candidatePaths);
    return { products: [], bySlug: new Map(), categories: [], brands: [] };
  }

  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = JSON.parse(raw) as {
    products: GeneratedCatalogProduct[];
    categories: Category[];
    brands: Brand[];
  };

  const bySlug = new Map<string, GeneratedCatalogProduct>();
  for (const p of parsed.products) {
    bySlug.set(p.slug, p);
    bySlug.set(p.id, p);
  }

  const store: CatalogStore = {
    products: parsed.products,
    bySlug,
    categories: parsed.categories,
    brands: parsed.brands,
  };

  globalForCatalog.__partslyGeneratedCatalog = store;
  return store;
}

export function queryCatalogProducts(opts: {
  q?: string | null;
  category?: string | null;
  brand?: string | null;
  inStock?: boolean;
  maxPrice?: number;
  sort?: string;
  page?: number;
  limit?: number;
}) {
  const { products } = loadGeneratedCatalog();
  let result = products;

  if (opts.maxPrice !== undefined && opts.maxPrice > 0) {
    const cap = opts.maxPrice;
    result = result.filter((p) => (p.variants?.[0]?.price || 0) <= cap);
  }

  if (opts.category && opts.category !== "all") {
    const catLower = opts.category.toLowerCase();
    result = result.filter(
      (p) =>
        p.categorySlug?.toLowerCase() === catLower ||
        p.category.toLowerCase() === catLower ||
        p.category.toLowerCase().replace(/[^a-z0-9]+/g, "-") === catLower
    );
  }

  if (opts.brand && opts.brand !== "all") {
    const brandLower = opts.brand.toLowerCase();
    result = result.filter(
      (p) =>
        p.brandSlug?.toLowerCase() === brandLower ||
        p.brand.toLowerCase() === brandLower
    );
  }

  if (opts.q && opts.q.trim()) {
    const q = opts.q.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.variants.some((v) => v.sku.toLowerCase().includes(q)) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (opts.inStock) {
    result = result.filter((p) => p.variants.some((v) => v.stock > 0));
  }

  const sorted = [...result];
  switch (opts.sort) {
    case "price-low":
    case "price-asc":
      sorted.sort((a, b) => (a.variants[0]?.price || 0) - (b.variants[0]?.price || 0));
      break;
    case "price-high":
    case "price-desc":
      sorted.sort((a, b) => (b.variants[0]?.price || 0) - (a.variants[0]?.price || 0));
      break;
    case "rating":
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case "featured":
    default:
      sorted.sort((a, b) => {
        const featDiff = (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
        if (featDiff !== 0) return featDiff;
        const stockA = a.variants.some((v) => v.stock > 0) ? 1 : 0;
        const stockB = b.variants.some((v) => v.stock > 0) ? 1 : 0;
        return stockB - stockA;
      });
      break;
  }

  const total = sorted.length;
  const page = Math.max(1, opts.page || 1);
  const limit = Math.max(1, opts.limit || 50);
  const start = (page - 1) * limit;
  const paged = sorted.slice(start, start + limit);

  return {
    products: paged,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  };
}

export function getCatalogProductBySlug(slug: string) {
  const { products, bySlug } = loadGeneratedCatalog();
  const product = bySlug.get(slug) || null;
  if (!product) return null;

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return { product, related };
}
