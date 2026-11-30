import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { loadGeneratedCatalog } from "@/lib/data/serverCatalog";

export async function GET() {
  try {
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

  const { brands } = loadGeneratedCatalog();
  return NextResponse.json({
    brands: brands.map((b) => ({
      id: b.id,
      name: b.name,
      slug: b.slug,
      productCount: b.count || 0,
    })),
  });
}
