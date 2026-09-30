import type { Metadata } from "next";
import { getProductBySlug } from "@/lib/data";

interface ProductLayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Electronic Component | Partsly",
      description: "Buy high-quality electronic components, microcontrollers, and sensors with 10-30m campus express delivery on Partsly.",
    };
  }

  const price = product.variants?.[0]?.price || 0;
  const mrp = product.variants?.[0]?.mrp || 0;
  const mainImage = product.images?.[0] || "https://partsly.in/og-image.png";

  return {
    title: `Buy ${product.name} (₹${price}) Online in India — Partsly`,
    description: `Buy ${product.name} at ₹${price} (MRP ₹${mrp}). Zero-DOA tested with pinout schematics & datasheet. 10-30 min express delivery to engineering college hostels on Partsly.in.`,
    keywords: [
      product.name,
      `buy ${product.name} online`,
      `${product.name} price India`,
      `${product.name} pinout datasheet`,
      `${product.category} online India`,
      product.brand || "Partsly",
      "Partsly campus delivery",
      "partsly.in",
    ],
    alternates: {
      canonical: `https://partsly.in/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} — ₹${price} | Partsly Campus Hardware`,
      description: `Buy ${product.name} online in India. Zero-DOA tested with verified pinout guides & code.`,
      url: `https://partsly.in/products/${product.slug}`,
      siteName: "Partsly",
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: mainImage.startsWith("http") ? mainImage : `https://partsly.in${mainImage}`,
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `Buy ${product.name} (₹${price}) — Partsly`,
      description: `Zero-DOA tested ${product.name} delivered in 10-30 minutes on campus.`,
      images: [mainImage.startsWith("http") ? mainImage : `https://partsly.in${mainImage}`],
    },
  };
}

export default function ProductLayout({ children }: ProductLayoutProps) {
  return <>{children}</>;
}
