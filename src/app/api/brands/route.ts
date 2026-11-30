import { NextResponse } from "next/server";
import { loadGeneratedCatalog } from "@/lib/data/serverCatalog";

export async function GET() {
  if (process.env.DATABASE_URL) {
    try {
      const { prisma } = await import("@/lib/prisma");
      const brands = await prisma.brand.findMany({
        include: {
          _count: {
            select: { products: true },
          },
        },
        orderBy: { name: "asc" },
      });

      if (brands.length > 0) {
        return NextResponse.json({
          brands: brands.map((b) => ({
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

  const { brands } = loadGeneratedCatalog();
  return NextResponse.json({
    brands: brands.map((b) => ({
      id: b.id,
      name: b.name,
      slug: b.slug,
      productCount: (b as { count?: number }).count || 0,
    })),
  });
}
