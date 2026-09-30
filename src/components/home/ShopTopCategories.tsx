import React from "react";
import Link from "next/link";
import Image from "next/image";

const TOP_CATEGORIES = [
  {
    id: "components",
    label: "Electronic Components",
    href: "/shop",
    bg: "bg-[#FFF3E0]",
    textColor: "text-[#d97706]",
    image: "/images/categories/cat_electronics.jpg",
  },
  {
    id: "laptop",
    label: "Laptop Servicing",
    href: "/services/laptop-servicing",
    bg: "bg-[#E3F2FD]",
    textColor: "text-[#1d4ed8]",
    image: "/images/categories/cat_laptop.jpg",
  },
  {
    id: "pcb",
    label: "PCB Fabrication",
    href: "/services/pcb",
    bg: "bg-[#F3E5F5]",
    textColor: "text-[#7e22ce]",
    image: "/images/categories/cat_pcb.jpg",
  },
  {
    id: "3dprint",
    label: "3D Print Enclosures",
    href: "/services/3d-printing",
    bg: "bg-[#E8F5E9]",
    textColor: "text-[#15803d]",
    image: "/images/categories/cat_3dprint.jpg",
  },
  {
    id: "kits",
    label: "Project Kits",
    href: "/projects",
    bg: "bg-[#FFF8E1]",
    textColor: "text-[#b45309]",
    image: "/images/categories/cat_kits.jpg",
  },
  {
    id: "docs",
    label: "IEEE Docs & Reports",
    href: "/services/documents",
    bg: "bg-[#FCE4EC]",
    textColor: "text-[#be185d]",
    image: "/images/categories/cat_docs.jpg",
  },
];

export function ShopTopCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
      <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-5 tracking-tight">
        Shop Our Top Categories
      </h2>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
        {TOP_CATEGORIES.map((cat) => (
          <Link
            key={cat.id}
            href={cat.href}
            className={`group flex flex-col items-center justify-between rounded-2xl p-3 sm:p-4 ${cat.bg} aspect-square transition-all duration-200 hover:scale-105 hover:shadow-lg active:scale-95 border border-black/5 overflow-hidden`}
          >
            <div className="relative w-14 h-14 sm:w-20 sm:h-20 my-auto group-hover:scale-110 transition-transform duration-300">
              <Image
                src={cat.image}
                alt={cat.label}
                fill
                sizes="(max-width: 768px) 80px, 100px"
                className="object-contain rounded-xl mix-blend-multiply drop-shadow-sm"
              />
            </div>
            <span
              className={`text-[11px] sm:text-xs font-extrabold text-center leading-tight ${cat.textColor}`}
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
