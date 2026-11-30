import { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { getProjectKits } from "@/lib/data";
import { loadGeneratedCatalog } from "@/lib/data/serverCatalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://partsly.in";

  // All static public pages
  const staticRoutes: MetadataRoute.Sitemap = [
    // Core
    { url: `${baseUrl}`, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/shop`, lastModified: new Date(), changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/projects`, lastModified: new Date(), changeFrequency: "daily", priority: 0.9 },
    { url: `${baseUrl}/build`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/ai`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.75 },

    // Services
    { url: `${baseUrl}/services/pcb`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/services/3d-printing`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/services/laptop-servicing`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/services/component-sourcing`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/services/documents`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/services/prototypes`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.8 },

    // Cart & Checkout
    { url: `${baseUrl}/cart`, lastModified: new Date(), changeFrequency: "always", priority: 0.65 },
    { url: `${baseUrl}/checkout`, lastModified: new Date(), changeFrequency: "always", priority: 0.6 },

    // Auth
    { url: `${baseUrl}/login`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },

    // QR
    { url: `${baseUrl}/qr`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },

    // Company
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/faq`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.6 },

    // Legal
    { url: `${baseUrl}/shipping-policy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/returns`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/cancellation`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/payment-info`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
  ];

  let dynamicRoutes: MetadataRoute.Sitemap = [];

  try {
    // 1. Product pages from Database (if connected) or static JSON catalog
    let productRoutes: MetadataRoute.Sitemap = [];
    let categoryRoutes: MetadataRoute.Sitemap = [];

    if (process.env.DATABASE_URL) {
      const products = await prisma.product.findMany({
        select: { slug: true, updatedAt: true },
      });
      productRoutes = products.map((p) => ({
        url: `${baseUrl}/products/${p.slug}`,
        lastModified: p.updatedAt || new Date(),
        changeFrequency: "daily",
        priority: 0.8,
      }));
    }

    if (productRoutes.length === 0) {
      const generated = loadGeneratedCatalog();
      productRoutes = generated.products.map((p) => ({
        url: `${baseUrl}/products/${p.slug}`,
        lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
        changeFrequency: "daily",
        priority: 0.8,
      }));
      categoryRoutes = generated.categories.map((cat) => ({
        url: `${baseUrl}/shop?category=${cat.slug}`,
        lastModified: new Date(),
        changeFrequency: "daily",
        priority: 0.85,
      }));
    }

    // 2. Project Kit pages
    const projectKits = await getProjectKits();
    const kitRoutes: MetadataRoute.Sitemap = projectKits.map((kit) => ({
      url: `${baseUrl}/projects/${kit.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.85,
    }));

    dynamicRoutes = [...productRoutes, ...kitRoutes, ...categoryRoutes];
  } catch {
    // Fallback to static JSON catalog if DB isn't reached
    const generated = loadGeneratedCatalog();
    dynamicRoutes = generated.products.map((p) => ({
      url: `${baseUrl}/products/${p.slug}`,
      lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
      changeFrequency: "daily",
      priority: 0.8,
    }));
  }

  return [...staticRoutes, ...dynamicRoutes];
}
