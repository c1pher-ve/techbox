import { NextResponse } from "next/server";
import { loadGeneratedCatalog } from "@/lib/data/serverCatalog";

export async function GET() {
  if (process.env.DATABASE_URL) {
    try {
      const { prisma } = await import("@/lib/prisma");
      const categories = await prisma.category.findMany({
        include: {
          _count: {
            select: { products: true },
          },
        },
        orderBy: { name: "asc" },
      });

      if (categories.length > 0) {
        return NextResponse.json({
          categories: categories.map((c) => ({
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

  const { categories } = loadGeneratedCatalog();
  return NextResponse.json({
    categories: categories.map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      icon: c.icon,
      productCount: c.count || 0,
    })),
  });
}
