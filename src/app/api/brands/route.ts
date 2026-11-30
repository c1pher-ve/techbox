import { NextResponse } from "next/server";
import { loadGeneratedCatalog } from "@/lib/data/serverCatalog";

export async function GET() {
  const staticCatalog = loadGeneratedCatalog();
  if (staticCatalog.brands && staticCatalog.brands.length > 0 && process.env.USE_DATABASE_CATALOG !== "true") {
    return NextResponse.json({
      brands: staticCatalog.brands.map((b) => ({
        id: b.id,
        name: b.name,
        slug: b.slug,
        productCount: (b as { count?: number }).count || 0,
      })),
    });
  }

  if (process.env.DATABASE_URL) {
    try {
      const { prisma } = await import("@/lib/prisma");
      const dbBrands = await prisma.brand.findMany({
        include: {
          _count: {
            select: { products: true },
          },
        },
        orderBy: { name: "asc" },
      });

      if (dbBrands.length > 0) {
        return NextResponse.json({
          brands: dbBrands.map((b) => ({
            id: b.id,
            name: b.name,
            slug: b.slug,
            logo: b.logo,
            productCount: b._count.products,
          })),
        });
      }
    } catch {
      // Fallback to static JSON catalog when DB is not connected
    }
  }

  return NextResponse.json({
    brands: staticCatalog.brands.map((b) => ({
      id: b.id,
      name: b.name,
      slug: b.slug,
      productCount: (b as { count?: number }).count || 0,
    })),
  });
}
