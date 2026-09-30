"use client";

import React from "react";
import Link from "next/link";
import {
  Cpu,
  Laptop,
  Layers,
  Printer,
  PackageCheck,
  FileSpreadsheet,
  ArrowRight,
  Zap,
  CheckCircle2,
} from "lucide-react";

const VERTICAL_HUBS = [
  {
    id: "components",
    title: "Electronic Components",
    subtitle: "Arduino, ESP32, Sensors & ICs",
    badge: "2,000+ In Stock",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    href: "/shop",
    icon: Cpu,
    gradient: "from-amber-500 to-orange-600",
    shadow: "shadow-orange-500/10",
    cta: "Explore Parts →",
    featuredItems: ["ESP32-WROOM-32", "Arduino Uno R3", "Ultrasonic HC-SR04"],
  },
  {
    id: "laptop-servicing",
    title: "Laptop Servicing & Parts",
    subtitle: "Thermal Repaste, RAM/SSD & Screens",
    badge: "Same Day Hostel Pick",
    badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
    href: "/services/laptop-servicing",
    icon: Laptop,
    gradient: "from-blue-600 to-cyan-500",
    shadow: "shadow-blue-500/10",
    cta: "Book Service →",
    featuredItems: ["Thermal Grizzly Repaste", "DDR4/DDR5 RAM", "NVMe M.2 SSDs"],
  },
  {
    id: "pcb-fabrication",
    title: "Custom PCB Fabrication",
    subtitle: "1 to 4 Layer FR-4 Board Milling",
    badge: "Instant Gerber Quote",
    badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
    href: "/services/pcb",
    icon: Layers,
    gradient: "from-purple-600 to-indigo-600",
    shadow: "shadow-purple-500/10",
    cta: "Upload Gerber →",
    featuredItems: ["Matte Black Solder Mask", "SMD Assembly", "Stencil Cutting"],
  },
  {
    id: "3d-printing",
    title: "3D Print Enclosures",
    subtitle: "Custom Sensor Cases & STL Models",
    badge: "PLA / ABS / Resin",
    badgeColor: "bg-orange-50 text-orange-700 border-orange-200",
    href: "/services/3d-printing",
    icon: Printer,
    gradient: "from-[#ff6a00] to-amber-500",
    shadow: "shadow-orange-500/10",
    cta: "Upload STL →",
    featuredItems: ["Tough PLA Enclosures", "High-Temp PETG", "Ultra-Fine Resin"],
  },
  {
    id: "project-kits",
    title: "Capstone Project Kits",
    subtitle: "Tested Hardware + Code + Wiring",
    badge: "Viva Ready Kits",
    badgeColor: "bg-[#ff6a00]/10 text-[#ff6a00] border-orange-200",
    href: "/projects",
    icon: PackageCheck,
    gradient: "from-emerald-600 to-teal-500",
    shadow: "shadow-emerald-500/10",
    cta: "Browse Kits →",
    featuredItems: ["IoT Agriculture", "Obstacle Robot", "Smart Health Band"],
  },
  {
    id: "ieee-documents",
    title: "IEEE Reports & Synopses",
    subtitle: "Project Decks, Code & Defense Q&As",
    badge: "100% Plagiarism Free",
    badgeColor: "bg-slate-100 text-slate-800 border-slate-300",
    href: "/services/documents",
    icon: FileSpreadsheet,
    gradient: "from-slate-800 to-slate-900",
    shadow: "shadow-slate-900/10",
    cta: "Get Documentation →",
    featuredItems: ["IEEE Paper Format", "Custom Circuit Diagram", "Viva QA Prep"],
  },
];

export function BlinkitCategoryHub() {
  return (
    <section className="py-8 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#ff6a00] text-xs font-mono font-bold uppercase tracking-wider mb-1.5">
              <Zap className="w-3.5 h-3.5 text-[#ff6a00] fill-[#ff6a00]" />
              <span>Blinkit-Speed Campus Quick Commerce</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Select Your Hardware Category or Engineering Service
            </h2>
          </div>

          <Link
            href="/shop"
            className="flex items-center gap-1.5 text-xs font-bold text-[#ff6a00] hover:text-[#ea580c] transition-colors group"
          >
            <span>View All Store Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Blinkit Style Grid (3 Cols on Desktop, 2 on Tablet, 1 on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {VERTICAL_HUBS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                className="group relative bg-slate-50 hover:bg-white rounded-2xl p-5 border border-slate-200 hover:border-[#ff6a00]/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 flex flex-col justify-between overflow-hidden"
              >
                {/* Top Row: Icon + Badge */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center shadow-md ${item.shadow} group-hover:scale-105 transition-transform duration-300`}
                    >
                      <Icon className="w-6 h-6 stroke-[2.2]" />
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-mono font-bold tracking-tight ${item.badgeColor}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#ff6a00] transition-colors leading-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-medium line-clamp-1 mb-4">
                    {item.subtitle}
                  </p>

                  {/* Featured Sub-items pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {item.featuredItems.map((sub, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] font-medium text-slate-700 shadow-2xs"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Bar */}
                <div className="pt-3 border-t border-slate-200/80 flex items-center justify-between text-xs font-bold text-[#ff6a00] group-hover:text-[#ea580c]">
                  <span className="flex items-center gap-1 text-[#ff6a00]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="text-[11px] text-slate-500 font-medium">Campus Dropzone Ready</span>
                  </span>
                  <span className="flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    <span>{item.cta}</span>
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
