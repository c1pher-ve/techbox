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

      {/* ── 2. AMAZON / FLIPKART STYLE FEATURE CARDS ROW ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 relative z-30 mb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              title: "Microcontrollers & IoT",
              desc: "Arduino, ESP32, STM32 & Pi",
              badge: "Up to 45% OFF",
              bg: "from-amber-500 to-orange-600",
              href: "/shop?category=development-boards",
              icon: Zap,
            },
            {
              title: "Turnkey Project Kits",
              desc: "Pre-tested code + schematics",
              badge: "Verified Hardware",
              bg: "from-blue-600 to-indigo-700",
              href: "/projects",
              icon: Layers,
            },
            {
              title: "Rapid PCB Fabrication",
              desc: "Upload Gerber • 24h quote",
              badge: "FR-4 Custom",
              bg: "from-purple-600 to-pink-600",
              href: "/services/pcb",
              icon: Wrench,
            },
            {
              title: "3D Print Enclosures",
              desc: "PLA/Resin sensor chassis",
              badge: "Rapid STL",
              bg: "from-emerald-600 to-teal-700",
              href: "/services/3d-printing",
              icon: Printer,
            },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="group relative bg-white border border-slate-200 rounded-2xl p-4 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.bg} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-orange-100 text-[#ff6a00] font-black text-[10px] border border-orange-200">
                    {card.badge}
                  </span>
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-black text-slate-900 group-hover:text-[#ff6a00] transition-colors leading-tight">
                    {card.title}
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">
                    {card.desc}
                  </p>
                </div>
                <div className="mt-3 text-[11px] font-extrabold text-[#ff6a00] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>Explore Catalog</span>
                  <span>→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── 3. SHOP TOP CATEGORIES ── */}
      <ShopTopCategories />

      {/* ── 4. AMAZON / FLIPKART STYLE LIGHTNING DEALS SECTION ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 w-full" aria-labelledby="deals-heading">
        {/* Amazon / Flipkart Smooth Deals Header Bar */}
        <div className="bg-gradient-to-r from-orange-50 via-amber-50/60 to-orange-50 text-slate-900 rounded-2xl p-5 mb-6 shadow-xs border border-orange-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#ff6a00] text-white flex items-center justify-center font-black text-xl shadow-sm">
              🔥
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 id="deals-heading" className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                  Today&apos;s Hot Deals in Electronics & Component Store
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-orange-100 text-[#ff6a00] text-[10px] font-mono font-extrabold uppercase border border-orange-200">
                  Up to 45% OFF
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Verified genuine components with fast express campus dispatch & zero payment friction
              </p>
            </div>
          </div>

          {/* Countdown Timer Box */}
          <div className="flex items-center gap-2.5 bg-white px-4 py-2 rounded-xl border border-orange-200 shadow-2xs shrink-0">
            <Clock className="w-4 h-4 text-[#ff6a00]" />
            <div className="text-xs font-mono font-bold text-slate-700 flex items-center gap-1">
              <span className="text-slate-900 font-extrabold">Ends In:</span>
              <span className="px-2 py-0.5 rounded bg-[#ff6a00] text-white font-black">04h</span>
              <span>:</span>
              <span className="px-2 py-0.5 rounded bg-[#ff6a00] text-white font-black">18m</span>
              <span>:</span>
              <span className="px-2 py-0.5 rounded bg-[#ff6a00] text-white font-black">42s</span>
            </div>
          </div>
        </div>

        {/* Filter Pills Row */}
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
                  ? "bg-[#ff6a00] text-white border-[#ff6a00] shadow-2xs font-extrabold"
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

      {/* ── 5. TURNKEY PROJECT KITS SHELF ── */}
      <section className="bg-slate-50 border-y border-slate-200 py-10" aria-labelledby="kits-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 id="kits-heading" className="text-xl sm:text-2xl font-bold text-slate-900">
                Turnkey Engineering Project Kits & Hardware Packages
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Pre-tested hardware + source code + schematics + viva PPT for student capstone projects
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
                  <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-md bg-white text-[10px] font-black text-[#ff6a00] border border-orange-200 shadow-2xs">
                    {kit.difficulty}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-1 justify-between">
                  <div>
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
                  </div>

                  <div>
                    <div className="mt-3 pt-3 border-t border-slate-100 space-y-1 text-[11px]">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <Code className="w-3 h-3 text-[#ff6a00]" />
                        <span>Full verified source code & schematics</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                        <CheckCircle2 className="w-3 h-3 text-[#ff6a00]" />
                        <span>Bench tested on campus hardware</span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-lg font-black text-slate-900">₹{kit.price}</span>
                        <span className="text-xs text-slate-400 line-through">₹{kit.mrp}</span>
                      </div>
                      <span className="text-xs font-bold text-[#ff6a00]">
                        Save ₹{kit.mrp - kit.price}
                      </span>
                    </div>

                    <Link
                      href={`/projects/${kit.slug}`}
                      className="mt-3 w-full py-2.5 px-3 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] text-white text-xs font-extrabold transition-colors flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <span>View Kit Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. LOW-COST PROJECT MANUFACTURING & FABRICATION SERVICES SECTION ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full" aria-labelledby="services-heading">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#ff6a00] text-xs font-bold mb-3">
            <Wrench className="w-3.5 h-3.5" />
            <span>Turnkey Student Engineering Services</span>
          </div>
          <h2 id="services-heading" className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Low-Cost Project Manufacturing & Custom Hardware Services
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Get custom electronics, working student prototypes, 24h PCB fabrication, and 3D printed enclosures built at ultra-affordable student budget costs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: "Low-Cost Hardware Prototypes",
              desc: "Complete circuit design, bench testing, code flashing & 100% working project assembly tailored for student budgets.",
              badge: "Low Cost Guarantee",
              href: "/services/prototypes",
              icon: Wrench,
              action: "Request Project Quote →",
            },
            {
              title: "Rapid PCB Manufacturing",
              desc: "1 to 4 layer professional FR-4 PCB fabrication with 24-hour turnaround and solder mask color customization.",
              badge: "Gerber 24h Quote",
              href: "/services/pcb",
              icon: Layers,
              action: "Upload Gerber File →",
            },
            {
              title: "3D Printed Enclosures & Cases",
              desc: "High-precision PLA, ABS & Resin custom enclosures for microcontrollers, sensors, and robotics chassis.",
              badge: "Instant STL Pricing",
              href: "/services/3d-printing",
              icon: Printer,
              action: "Get 3D Print Quote →",
            },
            {
              title: "IEEE Documentation & Reports",
              desc: "Comprehensive project documentation, circuit schematics, block diagrams, and viva defense presentation decks.",
              badge: "IEEE Compliant",
              href: "/services/documents",
              icon: FileText,
              action: "Order Project Docs →",
            },
          ].map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs hover:shadow-xl hover:border-[#ff6a00] transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 text-[#ff6a00] flex items-center justify-center group-hover:bg-[#ff6a00] group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-mono font-bold border border-slate-200">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#ff6a00] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  <Link
                    href={service.href}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-[#ff6a00] hover:text-white text-slate-800 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>{service.action}</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── 7. TRUST PILLARS ── */}
      <section className="border-t border-slate-200 bg-slate-50/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-orange-50 text-[#ff6a00] flex items-center justify-center border border-orange-200">
                <Truck className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">10-30m Campus Delivery</h4>
              <p className="text-[11px] text-slate-500">Direct to your hostel gate or lab</p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-orange-50 text-[#ff6a00] flex items-center justify-center border border-orange-200">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-900">100% Tested Zero-DOA</h4>
              <p className="text-[11px] text-slate-500">Every IC power tested before dispatch</p>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 rounded-full bg-orange-50 text-[#ff6a00] flex items-center justify-center border border-orange-200">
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
