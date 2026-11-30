import { NextResponse } from "next/server";
import { loadGeneratedCatalog } from "@/lib/data/serverCatalog";

export async function GET() {
  const staticCatalog = loadGeneratedCatalog();
  if (staticCatalog.categories && staticCatalog.categories.length > 0 && process.env.USE_DATABASE_CATALOG !== "true") {
    return NextResponse.json({
      categories: staticCatalog.categories.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        icon: c.icon,
        productCount: c.count || 0,
      })),
    });
  }

  if (process.env.DATABASE_URL) {
    try {
      const { prisma } = await import("@/lib/prisma");
      const dbCategories = await prisma.category.findMany({
        include: {
          _count: {
            select: { products: true },
          },
        },
        orderBy: { name: "asc" },
      });

      if (dbCategories.length > 0) {
        return NextResponse.json({
          categories: dbCategories.map((c) => ({
            id: c.id,
            name: c.name,
            slug: c.slug,
            description: c.description,
            image: c.image,
            icon: c.icon,
            productCount: c._count.products,
          })),
        });
      }
    } catch {
      // Fallback to static JSON catalog when DB is not connected
    }
  }

  return NextResponse.json({
    categories: staticCatalog.categories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      icon: c.icon,
      productCount: c.count || 0,
    })),
  });
}
