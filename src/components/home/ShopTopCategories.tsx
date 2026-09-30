import React from "react";
import Link from "next/link";

const TOP_CATEGORIES = [
  {
    id: "components",
    label: "Electronic Components",
    href: "/shop",
    bg: "bg-[#FFF3E0]",
    textColor: "text-orange-800",
    emoji: "⚡",
  },
  {
    id: "laptop",
    label: "Laptop Servicing",
    href: "/services/laptop-servicing",
    bg: "bg-[#E3F2FD]",
    textColor: "text-blue-800",
    emoji: "💻",
  },
  {
    id: "pcb",
    label: "PCB Fabrication",
    href: "/services/pcb",
    bg: "bg-[#F3E5F5]",
    textColor: "text-purple-800",
    emoji: "🔌",
  },
  {
    id: "3dprint",
    label: "3D Print Enclosures",
    href: "/services/3d-printing",
    bg: "bg-[#E8F5E9]",
    textColor: "text-green-800",
    emoji: "🖨️",
  },
  {
    id: "kits",
    label: "Project Kits",
    href: "/projects",
    bg: "bg-[#FFF8E1]",
    textColor: "text-amber-800",
    emoji: "📦",
  },
  {
    id: "docs",
    label: "IEEE Docs & Reports",
    href: "/services/documents",
    bg: "bg-[#FCE4EC]",
    textColor: "text-pink-800",
    emoji: "📄",
  },
];

export function ShopTopCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-5">
        Shop Our Top Categories
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
        {TOP_CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={cat.href}
            className={`group flex flex-col items-center justify-center rounded-2xl p-4 sm:p-5 ${cat.bg} aspect-square transition-all duration-200 hover:scale-105 hover:shadow-md active:scale-95`}
          >
            <span className="text-3xl sm:text-4xl mb-2 group-hover:scale-110 transition-transform duration-200">
              {cat.emoji}
            </span>
            <span
              className={`text-[11px] sm:text-xs font-bold text-center leading-tight ${cat.textColor}`}
            >
              {cat.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default ShopTopCategories;
