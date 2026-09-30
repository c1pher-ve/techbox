import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buy Electronic Components & Sensors Online in India — Partsly Catalog",
  description:
    "Explore 10,000+ electronic components, microcontrollers, sensors, power modules, ICs & passive components. 10-30 min express delivery to engineering college hostels on Partsly.in.",
  keywords: [
    "buy electronic components online India",
    "electronics store India",
    "Arduino Uno buy online",
    "ESP32 Wi-Fi module India",
    "sensors shop online",
    "power electronics modules",
    "Partsly hardware shop",
    "partsly.in",
  ],
  alternates: {
    canonical: "https://partsly.in/shop",
  },
  openGraph: {
    title: "Electronic Components & Hardware Catalog | Partsly India",
    description: "Genuine microcontrollers, sensors, ICs & modules with same-day campus dispatch.",
    url: "https://partsly.in/shop",
    siteName: "Partsly",
  },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
