import React from "react";
import Link from "next/link";
import { Zap, Laptop, Plug, Printer, Package, FileText } from "lucide-react";

const TOP_CATEGORIES = [
  {
    id: "components",
    label: "Electronic Components",
    href: "/shop",
    bg: "bg-[#FFF3E0]",
    textColor: "text-[#d97706]",
    icon: Zap,
    iconColor: "text-[#f59e0b]",
  },
  {
    id: "laptop",
    label: "Laptop Servicing",
    href: "/services/laptop-servicing",
    bg: "bg-[#E3F2FD]",
    textColor: "text-[#1d4ed8]",
    icon: Laptop,
    iconColor: "text-[#3b82f6]",
  },
  {
    id: "pcb",
    label: "PCB Fabrication",
    href: "/services/pcb",
    bg: "bg-[#F3E5F5]",
    textColor: "text-[#7e22ce]",
    icon: Plug,
    iconColor: "text-[#a855f7]",
  },
  {
    id: "3dprint",
    label: "3D Print Enclosures",
    href: "/services/3d-printing",
    bg: "bg-[#E8F5E9]",
    textColor: "text-[#15803d]",
    icon: Printer,
    iconColor: "text-[#22c55e]",
  },
  {
    id: "kits",
    label: "Project Kits",
    href: "/projects",
    bg: "bg-[#FFF8E1]",
    textColor: "text-[#b45309]",
    icon: Package,
    iconColor: "text-[#d97706]",
  },
  {
    id: "docs",
    label: "IEEE Docs & Reports",
    href: "/services/documents",
    bg: "bg-[#FCE4EC]",
    textColor: "text-[#be185d]",
    icon: FileText,
    iconColor: "text-[#ec4899]",
  },
];

export function ShopTopCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-5 tracking-tight">
        Shop Our Top Categories
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
        {TOP_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          return (
            <Link
              key={cat.id}
              href={cat.href}
              className={`group flex flex-col items-center justify-center rounded-2xl p-3.5 sm:p-5 ${cat.bg} aspect-square transition-all duration-200 hover:scale-105 hover:shadow-md active:scale-95 border border-black/5`}
            >
              <div className="mb-1.5 sm:mb-2.5 group-hover:scale-110 transition-transform duration-200">
                <Icon className={`w-8 h-8 sm:w-10 sm:h-10 ${cat.iconColor}`} />
              </div>
              <span
                className={`text-[11px] sm:text-xs font-extrabold text-center leading-tight ${cat.textColor}`}
              >
                {cat.label}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default ShopTopCategories;
