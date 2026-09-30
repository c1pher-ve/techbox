import type { Metadata } from "next";
import { getProjectKitBySlug } from "@/lib/data";

interface ProjectLayoutProps {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const kit = await getProjectKitBySlug(slug);

  if (!kit) {
    return {
      title: "Engineering Project Kit | Partsly",
      description: "Pre-tested hardware project kits for Capstone, B.Tech, and M.Tech engineering students.",
    };
  }

  return {
    title: `Buy ${kit.title} (₹${kit.price}) Engineering Kit — Partsly`,
    description: `Complete ${kit.title} kit with hardware components, schematics, source code & viva PPT. Zero-DOA bench tested on campus.`,
    keywords: [
      kit.title,
      `buy ${kit.title} kit online`,
      `${kit.category} project kit`,
      "engineering project kits India",
      "B.Tech capstone project hardware",
      "Partsly engineering projects",
    ],
    alternates: {
      canonical: `https://partsly.in/projects/${kit.slug}`,
    },
    openGraph: {
      title: `${kit.title} — ₹${kit.price} | Turnkey Project Kit`,
      description: kit.description,
      url: `https://partsly.in/projects/${kit.slug}`,
      siteName: "Partsly",
      type: "website",
    },
  };
}

export default function ProjectLayout({ children }: ProjectLayoutProps) {
  return <>{children}</>;
}
