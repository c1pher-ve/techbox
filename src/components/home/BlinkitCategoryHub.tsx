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
  Zap,
} from "lucide-react";

const BLINKIT_CATEGORIES = [
  {
    id: "components",
    title: "Components & ICs",
    subtitle: "Arduino, ESP32 & Sensors",
    eta: "15 MINS",
    href: "/shop",
    icon: Cpu,
    bg: "bg-amber-50 hover:bg-amber-100/80",
    iconBg: "bg-[#FFC700] text-slate-950",
    border: "border-amber-200",
    badgeBg: "bg-[#54B226] text-white",
  },
  {
    id: "laptop-servicing",
    title: "Laptop Servicing",
    subtitle: "Repaste, RAM/SSD & Screens",
    eta: "SAME DAY",
    href: "/services/laptop-servicing",
    icon: Laptop,
    bg: "bg-blue-50 hover:bg-blue-100/80",
    iconBg: "bg-[#007AFF] text-white",
    border: "border-blue-200",
    badgeBg: "bg-[#007AFF] text-white",
  },
  {
    id: "pcb-fabrication",
    title: "Custom PCB",
    subtitle: "1-4 Layer FR-4 Milling",
    eta: "PCB QUOTE",
    href: "/services/pcb",
    icon: Layers,
    bg: "bg-purple-50 hover:bg-purple-100/80",
    iconBg: "bg-[#9333EA] text-white",
    border: "border-purple-200",
    badgeBg: "bg-[#9333EA] text-white",
  },
  {
    id: "3d-printing",
    title: "3D Print Cases",
    subtitle: "PLA, ABS & Resin Models",
    eta: "3D PRINT",
    href: "/services/3d-printing",
    icon: Printer,
    bg: "bg-orange-50 hover:bg-orange-100/80",
    iconBg: "bg-[#FF6A00] text-white",
    border: "border-orange-200",
    badgeBg: "bg-[#FF6A00] text-white",
  },
  {
    id: "project-kits",
    title: "Capstone Kits",
    subtitle: "Tested Code + Hardware",
    eta: "VIVA READY",
    href: "/projects",
    icon: PackageCheck,
    bg: "bg-emerald-50 hover:bg-emerald-100/80",
    iconBg: "bg-[#137333] text-white",
    border: "border-emerald-200",
    badgeBg: "bg-[#137333] text-white",
  },
  {
    id: "ieee-documents",
    title: "IEEE Reports",
    subtitle: "Synopses & Defense PPTs",
    eta: "DOCS HUB",
    href: "/services/documents",
    icon: FileSpreadsheet,
    bg: "bg-slate-100 hover:bg-slate-200",
    iconBg: "bg-[#0F172A] text-white",
    border: "border-slate-300",
    badgeBg: "bg-[#0F172A] text-white",
  },
];

export function BlinkitCategoryHub() {
  return (
    <section className="py-4 sm:py-6 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex items-center justify-between mb-3.5">
          <div>
            <h3 className="text-sm sm:text-base font-black text-slate-900 tracking-tight flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#ff6a00] fill-[#ff6a00]" />
              <span>Shop by Category & Services</span>
            </h3>
            <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
              10-15 min campus delivery to hostel dropzones
            </p>
          </div>
          <Link
            href="/shop"
            className="text-xs font-bold text-[#ff6a00] hover:underline shrink-0"
          >
            View All →
          </Link>
        </div>

        {/* Blinkit Quick Commerce Grid (3 Columns on Mobile, 6 Columns on Desktop) */}
        <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-4">
          {BLINKIT_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                href={cat.href}
                className={`group p-2.5 sm:p-4 rounded-2xl ${cat.bg} border ${cat.border} transition-all duration-200 hover:shadow-md flex flex-col items-center text-center justify-between h-full relative overflow-hidden`}
              >
                <div className="w-full flex flex-col items-center">
                  {/* Speed Badge */}
                  <span className={`inline-block px-1.5 py-0.5 rounded text-[9px] font-mono font-black mb-2 ${cat.badgeBg}`}>
                    ⚡ {cat.eta}
                  </span>

                  {/* Category Icon */}
                  <div
                    className={`w-11 h-11 sm:w-13 sm:h-13 rounded-2xl ${cat.iconBg} flex items-center justify-center mx-auto mb-2 shadow-xs group-hover:scale-105 transition-transform duration-200`}
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
                  </div>

                  {/* Title */}
                  <h4 className="text-[11px] sm:text-xs font-black text-slate-900 group-hover:text-[#ff6a00] leading-tight line-clamp-2">
                    {cat.title}
                  </h4>
                </div>

                <span className="text-[10px] font-bold text-slate-500 group-hover:text-[#ff6a00] mt-2 block sm:hidden">
                  Explore →
                </span>
                <span className="text-xs font-bold text-slate-700 group-hover:text-[#ff6a00] mt-3 hidden sm:flex items-center gap-1">
                  <span>Order Now</span>
                  <span>→</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
