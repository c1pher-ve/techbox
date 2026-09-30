import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Layers,
  Wrench,
  Printer,
  FileText,
  Truck,
  ShieldCheck,
  Sparkles,
  Zap,
  Code,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProjectDropzone } from "@/components/projects/ProjectDropzone";
import { HeroBannerSlider } from "@/components/home/HeroBannerSlider";
import { ShopTopCategories } from "@/components/home/ShopTopCategories";
import { getProducts, getProjectKits } from "@/lib/data";

export default async function HomePage() {
  const featuredProducts = await getProducts({ limit: 8 });
  const featuredKits = (await getProjectKits()).slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-900 selection:bg-[#ff6a00] selection:text-white">

      {/* ── 1. HERO BANNER SLIDESHOW ── */}
      <HeroBannerSlider />

      {/* ── 2. SHOP TOP CATEGORIES (Shopcart-style colored tiles) ── */}
      <ShopTopCategories />

      {/* ── 3. TODAY'S DEALS PRODUCT GRID ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Today&apos;s Deals in Electronic Components
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Handpicked parts with same-day campus dispatch
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-1 text-sm font-semibold text-[#ff6a00] hover:text-[#ea580c] hover:underline transition-colors"
          >
            <span>See all</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Filter Pills Row (Shopcart style) */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1 no-scrollbar">
          {[
            "All Components",
            "Microcontrollers",
            "Sensors & Modules",
            "Power Electronics",
            "Displays",
            "Wireless Modules",
            "Passive Components",
          ].map((filter, idx) => (
            <Link
              key={filter}
              href={`/shop?filter=${filter.toLowerCase().replace(/\s+/g, "-")}`}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-xs font-semibold whitespace-nowrap transition-all ${
                idx === 0
                  ? "bg-[#ff6a00] text-white border-[#ff6a00] shadow-sm"
                  : "bg-white text-slate-700 border-slate-200 hover:border-[#ff6a00] hover:text-[#ff6a00]"
              }`}
            >
              {filter}
            </Link>
          ))}
        </div>

        {/* Product Grid */}
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-slate-500 text-sm bg-white rounded-2xl border border-slate-200">
            Components will display here once catalog is loaded.
          </div>
        )}

        {/* Mobile See All */}
        <div className="sm:hidden mt-5 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ff6a00] text-white text-sm font-bold shadow-sm hover:bg-[#ea580c] transition-colors"
          >
            <span>See All Components</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── 4. CAPSTONE PROJECT KITS SHELF ── */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Turnkey Engineering Project Kits
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Pre-tested hardware + source code + schematics + viva PPT
              </p>
            </div>
            <Link
              href="/projects"
              className="hidden sm:flex items-center gap-1 text-sm font-semibold text-[#ff6a00] hover:text-[#ea580c] hover:underline transition-colors"
            >
              <span>See all kits</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {featuredKits.map((kit) => (
              <div
                key={kit.id}
                className="rounded-2xl bg-white border border-slate-200 hover:border-[#ff6a00] hover:shadow-lg transition-all flex flex-col justify-between overflow-hidden group"
              >
                {/* Image */}
                <div className="relative aspect-video w-full bg-slate-50 overflow-hidden border-b border-slate-100">
                  <Image
                    src={kit.images[0] || "/banners/banner-kits.jpg"}
                    alt={kit.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-white text-[10px] font-bold text-[#ff6a00] border border-orange-200 shadow-xs">
                    {kit.difficulty}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1.5">
                    <span className="font-semibold uppercase text-[10px]">{kit.category}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#ff6a00]" />
                      <span>{kit.buildTime}</span>
                    </span>
                  </div>

                  <Link href={`/projects/${kit.slug}`}>
                    <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#ff6a00] transition-colors line-clamp-2 leading-snug">
                      {kit.title}
                    </h3>
                  </Link>

                  <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {kit.description}
                  </p>

                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-1 text-[11px]">
                    <div className="flex items-center gap-1.5 text-slate-700">
                      <Code className="w-3 h-3 text-[#ff6a00]" />
                      <span>Full verified source code & schematics</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
                      <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                      <span>Zero-DOA bench tested on campus</span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-lg font-black text-slate-900">₹{kit.price}</span>
                      <span className="text-xs text-slate-400 line-through">₹{kit.mrp}</span>
                    </div>
                    <span className="text-xs font-bold text-emerald-700">
                      Save ₹{kit.mrp - kit.price}
                    </span>
                  </div>

                  <Link
                    href={`/projects/${kit.slug}`}
                    className="mt-3 w-full py-2 px-3 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] text-white text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>View Kit Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. BOM SCANNER / PROJECT DROPZONE ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#ff6a00] text-xs font-bold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Smart BOM & Circuit Matcher</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              Have a Circuit Diagram or Component BOM List?
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Upload your circuit schematic, parts list image, or Excel BOM. Our catalog engine
              cross-references live campus stock to build your 1-click cart.
            </p>
          </div>
          <ProjectDropzone />
        </div>
      </section>

      {/* ── 6. TRUST PILLARS ── */}
      <section className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-200">
                <Truck className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">10-30m Campus Delivery</h4>
              <p className="text-[11px] text-slate-500">Direct to your hostel gate or lab</p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-700 flex items-center justify-center border border-blue-200">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">100% Tested Zero-DOA</h4>
              <p className="text-[11px] text-slate-500">Every IC power tested before dispatch</p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-700 flex items-center justify-center border border-amber-200">
                <Code className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">Code & Schematics</h4>
              <p className="text-[11px] text-slate-500">Verified pinout guides & scripts</p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-orange-50 text-[#ff6a00] flex items-center justify-center border border-orange-200">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">UPI & Campus Cash</h4>
              <p className="text-[11px] text-slate-500">Zero payment friction for students</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
