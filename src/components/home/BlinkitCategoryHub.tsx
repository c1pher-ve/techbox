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
  Clock,
} from "lucide-react";

const BLINKIT_CATEGORIES = [
  {
    id: "components",
    title: "Electronic Components",
    subtext: "Arduino, ESP32, Sensors & ICs",
    eta: "15 MINS",
    href: "/shop",
    icon: Cpu,
    bg: "bg-[#FFF8E7] hover:bg-[#FFF3D1]",
    iconBg: "bg-[#FFC700] text-slate-950",
    border: "border-[#FFE599]",
    badgeBg: "bg-[#54B226] text-white",
  },
  {
    id: "laptop-servicing",
    title: "Laptop Servicing & Parts",
    subtext: "Thermal Repaste, RAM/SSD & Screens",
    eta: "SAME DAY",
    href: "/services/laptop-servicing",
    icon: Laptop,
    bg: "bg-[#EBF5FF] hover:bg-[#D6EAFF]",
    iconBg: "bg-[#007AFF] text-white",
    border: "border-[#B8DCFF]",
    badgeBg: "bg-[#007AFF] text-white",
  },
  {
    id: "pcb-fabrication",
    title: "Custom PCB Fabrication",
    subtext: "1-4 Layer FR-4 Milling & Stencils",
    eta: "INSTANT QUOTE",
    href: "/services/pcb",
    icon: Layers,
    bg: "bg-[#F3E8FF] hover:bg-[#E9D5FF]",
    iconBg: "bg-[#9333EA] text-white",
    border: "border-[#DDD6FE]",
    badgeBg: "bg-[#9333EA] text-white",
  },
  {
    id: "3d-printing",
    title: "3D Print Enclosures",
    subtext: "PLA, ABS & Resin Sensor Cases",
    eta: "RAPID PRINT",
    href: "/services/3d-printing",
    icon: Printer,
    bg: "bg-[#FFF1F0] hover:bg-[#FFE3E0]",
    iconBg: "bg-[#FF6A00] text-white",
    border: "border-[#FFCCC7]",
    badgeBg: "bg-[#FF6A00] text-white",
  },
  {
    id: "project-kits",
    title: "Capstone Project Kits",
    subtext: "Hardware + Pre-flashed Code",
    eta: "VIVA READY",
    href: "/projects",
    icon: PackageCheck,
    bg: "bg-[#E6F4EA] hover:bg-[#CEEAD6]",
    iconBg: "bg-[#137333] text-white",
    border: "border-[#A8DADC]",
    badgeBg: "bg-[#137333] text-white",
  },
  {
    id: "ieee-documents",
    title: "IEEE Reports & Synopses",
    subtext: "Project Decks, Code & Defense Q&As",
    eta: "PLAG-FREE",
    href: "/services/documents",
    icon: FileSpreadsheet,
    bg: "bg-[#F1F5F9] hover:bg-[#E2E8F0]",
    iconBg: "bg-[#0F172A] text-white",
    border: "border-[#CBD5E1]",
    badgeBg: "bg-[#0F172A] text-white",
  },
];

export function BlinkitCategoryHub() {
  return (
    <section className="py-6 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Blinkit Style Yellow Header Bar */}
        <div className="bg-[#F7C200] rounded-2xl p-4 sm:p-5 mb-6 text-slate-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm relative overflow-hidden">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-950 text-white flex items-center justify-center font-black shrink-0 shadow-xs">
              <Zap className="w-5 h-5 text-[#F7C200] fill-[#F7C200]" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-[11px] font-mono font-black uppercase tracking-wider text-slate-900">
                <Clock className="w-3.5 h-3.5" />
                <span>HYDERABAD CAMPUS QUICK COMMERCE</span>
              </div>
              <h2 className="text-lg sm:text-xl font-black text-slate-950 tracking-tight leading-none mt-0.5">
                Blinkit-Speed Delivery to Hostel Dropzones
              </h2>
            </div>
          </div>

          <Link
            href="/shop"
            className="px-4 py-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-white text-xs font-extrabold flex items-center gap-1.5 transition-all shrink-0 cursor-pointer shadow-xs"
          >
            <span>Browse All 2,000+ Items</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Section Heading */}
        <div className="mb-4">
          <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
            Shop by Category & Services
          </h3>
          <p className="text-xs text-slate-600 font-medium">
            Select a category for 10-15 minute delivery to your hostel dropzone or lab
          </p>
        </div>

        {/* Blinkit Category Grid (6 Columns on Large Screens) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {BLINKIT_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.id}
                href={cat.href}
                className={`group p-4 rounded-2xl ${cat.bg} border ${cat.border} transition-all duration-200 hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between h-full relative overflow-hidden`}
              >
                <div>
                  {/* ETA Badge */}
                  <div className="flex items-center justify-between gap-1 mb-3">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-black ${cat.badgeBg}`}>
                      ⚡ {cat.eta}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-2xl ${cat.iconBg} flex items-center justify-center mb-3 shadow-xs group-hover:scale-110 transition-transform duration-200`}>
                    <Icon className="w-6 h-6 stroke-[2.2]" />
                  </div>

                  {/* Title & Subtext */}
                  <h4 className="text-xs sm:text-sm font-black text-slate-900 group-hover:text-[#ff6a00] transition-colors leading-tight mb-1">
                    {cat.title}
                  </h4>
                  <p className="text-[11px] text-slate-600 font-medium line-clamp-2 leading-snug">
                    {cat.subtext}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-900/5 text-[11px] font-bold text-slate-900 group-hover:text-[#ff6a00] flex items-center justify-between">
                  <span>Order Now</span>
                  <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

