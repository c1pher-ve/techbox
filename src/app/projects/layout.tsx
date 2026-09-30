import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Turnkey Engineering Project Kits with Code & Schematics — Partsly",
  description:
    "Pre-tested hardware project kits for Capstone, B.Tech, M.Tech, and Diploma students. Complete with verified circuit schematics, source code & viva PPT.",
  keywords: [
    "engineering project kits",
    "capstone project hardware India",
    "B.Tech project kits with code",
    "IoT project kits Arduino ESP32",
    "Partsly project kits",
    "partsly.in",
  ],
  alternates: {
    canonical: "https://partsly.in/projects",
  },
  openGraph: {
    title: "Turnkey Engineering Project Kits | Partsly",
    description: "Pre-tested hardware + verified source code + schematics + viva PPT.",
    url: "https://partsly.in/projects",
    siteName: "Partsly",
  },
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
