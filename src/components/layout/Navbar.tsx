"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";
import { BRAND } from "@/config/brand";
import {
  Search,
  ShoppingCart,
  Heart,
  User,
  Menu,
  X,
  Sparkles,
  ShieldAlert,
  ChevronDown,
  Layers,
  Printer,
  Wrench,
  FileText,
  Phone,
  Truck,
  Cpu,
  Laptop,
  MapPin,
  Globe,
  Tag,
  Zap,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();

  // Hide Navbar completely on maintenance page for public visitors
  if (pathname === "/maintenance") {
    return null;
  }

  const {
    cartCount,
    setIsCartDrawerOpen,
    setIsSearchOpen,
    setIsAuthModalOpen,
    wishlist,
    user,
  } = useApp();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const categoriesDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close categories dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        categoriesDropdownRef.current &&
        !categoriesDropdownRef.current.contains(e.target as Node)
      ) {
        setIsCategoriesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const categories = [
    {
      name: "Electronic Components",
      desc: "Arduino, ESP32, sensors & ICs",
      href: "/shop",
      icon: Cpu,
    },
    {
      name: "Laptop Servicing & Parts",
      desc: "Repasting, RAM/SSD upgrades & screens",
      href: "/services/laptop-servicing",
      icon: Laptop,
    },
    {
      name: "PCB Manufacturing",
      desc: "1 to 4 layer rapid FR-4 custom boards",
      href: "/services/pcb",
      icon: Layers,
    },
    {
      name: "3D Print Enclosures",
      desc: "Custom PLA, ABS & Resin sensor cases",
      href: "/services/3d-printing",
      icon: Printer,
    },
    {
      name: "Working Prototypes",
      desc: "Bench-tested assembly & firmware flash",
      href: "/services/prototypes",
      icon: Wrench,
    },
    {
      name: "Project Documentation",
      desc: "IEEE reports, PPT decks & viva defense",
      href: "/services/documents",
      icon: FileText,
    },
  ];

  const isAdminRoute = pathname.startsWith("/admin");

  // Dedicated Staff Operations Console Header
  if (isAdminRoute) {
    return (
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 py-2.5 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Left: Brand + Console Identifier */}
            <div className="flex items-center gap-4 shrink-0">
              <Link href="/admin" className="flex items-center gap-3">
                <Image
                  src={BRAND.logo}
                  alt={BRAND.displayName}
                  width={120}
                  height={34}
                  priority
                  className="h-8 w-auto object-contain"
                />
                <span className="px-2 py-0.5 rounded-md bg-orange-50 text-[#ff6a00] border border-orange-200 text-[10px] font-mono font-bold uppercase tracking-wider">
                  Staff Console
                </span>
              </Link>

              <nav className="hidden md:flex items-center gap-1 pl-4 border-l border-slate-200">
                <Link
                  href="/admin"
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    pathname === "/admin"
                      ? "text-[#ff6a00] bg-orange-50 font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  Overview
                </Link>
                <Link
                  href="/admin/orders"
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    pathname === "/admin/orders"
                      ? "text-[#ff6a00] bg-orange-50 font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  Orders & Dispatch
                </Link>
                <Link
                  href="/admin/projects"
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    pathname === "/admin/projects"
                      ? "text-[#ff6a00] bg-orange-50 font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  Quote Studio
                </Link>
                <Link
                  href="/admin/products"
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    pathname === "/admin/products"
                      ? "text-[#ff6a00] bg-orange-50 font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  Catalog
                </Link>
                <Link
                  href="/admin/inventory"
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    pathname === "/admin/inventory"
                      ? "text-[#ff6a00] bg-orange-50 font-bold"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  Inventory Ledger
                </Link>
              </nav>
            </div>

            {/* Right: Quick Actions & Exit to Storefront */}
            <div className="flex items-center gap-3">
              <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-700 font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Production Dispatch Live</span>
              </div>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                <div className="w-5 h-5 rounded-full bg-orange-100 border border-orange-300 flex items-center justify-center text-[10px] font-bold text-[#ff6a00]">
                  SU
                </div>
                <span className="hidden sm:inline text-slate-700 font-medium text-[11px]">
                  Operations Lead
                </span>
              </div>

              <Link
                href="/"
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-semibold text-slate-800 transition-all shadow-xs"
              >
                <span>← Exit to Store</span>
              </Link>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <>
      {/* ── TOP ANNOUNCEMENT BAR (Shopcart Style) ── */}
      <div className="bg-slate-900 text-white w-full z-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-9 text-[12px]">
            {/* Left: Phone */}
            <div className="hidden sm:flex items-center gap-1.5 text-slate-300 font-medium">
              <Phone className="w-3.5 h-3.5 text-[#ff6a00]" />
              <span>+91 70326 35858</span>
            </div>

            {/* Center: Promo */}
            <div className="flex items-center gap-2 font-semibold">
              <Zap className="w-3.5 h-3.5 text-[#ff6a00] fill-[#ff6a00]" />
              <span className="text-white text-[12px]">
                Up to 45% Off on Selected Components
              </span>
              <span className="text-slate-400 hidden sm:inline">|</span>
              <Link
                href="/shop"
                className="hidden sm:inline font-bold text-[#ff6a00] hover:text-orange-400 underline underline-offset-2 transition-colors"
              >
                Shop Now
              </Link>
            </div>

            {/* Right: Lang + Location */}
            <div className="hidden sm:flex items-center gap-3 text-slate-300 font-medium">
              <button className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
                <Globe className="w-3.5 h-3.5" />
                <span>Eng</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              <button className="flex items-center gap-1 hover:text-white transition-colors cursor-pointer">
                <MapPin className="w-3.5 h-3.5" />
                <span>Campus</span>
                <ChevronDown className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── MAIN NAVBAR (Shopcart White Style) ── */}
      <header
        className={`sticky top-0 z-40 bg-white border-b border-slate-200 transition-shadow duration-200 ${
          isScrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 md:gap-6 h-16">

            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0 group">
              <Image
                src={BRAND.logo}
                alt={BRAND.displayName}
                width={140}
                height={40}
                priority
                className="h-9 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              />
            </Link>

            {/* ── Desktop Nav Links ── */}
            <nav className="hidden lg:flex items-center gap-1">
              {/* Categories Dropdown */}
              <div className="relative" ref={categoriesDropdownRef}>
                <button
                  onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    isCategoriesOpen
                      ? "text-[#ff6a00] bg-orange-50"
                      : "text-slate-700 hover:text-[#ff6a00] hover:bg-orange-50/50"
                  }`}
                >
                  <span>Categories</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      isCategoriesOpen ? "rotate-180 text-[#ff6a00]" : "text-slate-500"
                    }`}
                  />
                </button>

                {isCategoriesOpen && (
                  <div className="absolute left-0 top-full mt-2 w-72 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 py-1.5">
                      All Categories
                    </div>
                    <div className="space-y-0.5">
                      {categories.map((cat) => {
                        const Icon = cat.icon;
                        return (
                          <Link
                            key={cat.name}
                            href={cat.href}
                            onClick={() => setIsCategoriesOpen(false)}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-orange-50 text-slate-700 hover:text-slate-900 transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center text-[#ff6a00] shrink-0 group-hover:bg-[#ff6a00] group-hover:text-white group-hover:border-[#ff6a00] transition-colors">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-bold group-hover:text-[#ff6a00] transition-colors">
                                {cat.name}
                              </div>
                              <div className="text-[11px] text-slate-500 leading-snug mt-0.5">
                                {cat.desc}
                              </div>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/ai"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-black text-white bg-gradient-to-r from-[#ff6a00] to-[#ea580c] shadow-xs hover:scale-105 transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 fill-white" />
                <span>PAI Copilot</span>
              </Link>

              <Link
                href="/shop?deals=true"
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#ff6a00] hover:bg-orange-50/50 transition-colors"
              >
                <Tag className="w-3.5 h-3.5" />
                <span>Deals</span>
              </Link>

              <Link
                href="/projects"
                className="px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#ff6a00] hover:bg-orange-50/50 transition-colors"
              >
                What&apos;s New
              </Link>

              <Link
                href="/account/orders"
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#ff6a00] hover:bg-orange-50/50 transition-colors"
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Delivery</span>
              </Link>
            </nav>

            {/* ── Search Bar (Amazon / Flipkart Style) ── */}
            <div className="flex-1 max-w-xl hidden md:block">
              <div className="flex items-center h-10.5 bg-white border-2 border-slate-300 hover:border-[#ff6a00] rounded-xl overflow-hidden shadow-xs focus-within:border-[#ff6a00] transition-all">
                {/* Category Prefix Dropdown */}
                <button
                  onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                  className="h-full px-3 bg-slate-100 border-r border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1 hover:bg-slate-200 shrink-0 transition-colors cursor-pointer"
                >
                  <span>All Parts</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                </button>

                {/* Search Input Field */}
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="flex-1 h-full px-3.5 flex items-center justify-between text-slate-400 text-xs text-left cursor-pointer bg-transparent hover:bg-slate-50/50"
                >
                  <span className="truncate font-medium text-slate-500">
                    Search 10,000+ Electronic Parts, Arduino, Sensors, ICs...
                  </span>
                </button>

                {/* Amazon/Flipkart Orange Search CTA Button */}
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="h-full px-5 bg-[#ff6a00] hover:bg-[#ea580c] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer shadow-xs"
                  title="Search Catalog"
                >
                  <Search className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* ── Right Actions ── */}
            <div className="flex items-center gap-1 sm:gap-2 shrink-0 ml-auto lg:ml-0">
              {/* Mobile Search */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="md:hidden p-2.5 rounded-xl text-slate-700 hover:text-[#ff6a00] hover:bg-orange-50 transition-colors"
                title="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Account */}
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-[#ff6a00] hover:bg-orange-50/50 transition-colors"
                title="Account"
              >
                <User className="w-4 h-4" />
                <span className="hidden md:inline">
                  {user ? user.name.split(" ")[0] : "Account"}
                </span>
              </button>

              {/* Wishlist */}
              <Link
                href="/account/wishlist"
                className="relative hidden sm:flex p-2.5 rounded-lg text-slate-700 hover:text-[#ff6a00] hover:bg-orange-50/50 transition-colors"
                title="Wishlist"
              >
                <Heart className="w-4.5 h-4.5" />
                {wishlist.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-[#ff6a00] text-white text-[9px] font-black flex items-center justify-center">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <button
                onClick={() => setIsCartDrawerOpen(true)}
                className="flex items-center gap-2 h-10 px-4 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] text-white font-bold text-sm transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Cart</span>
                {cartCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-white text-[#ff6a00] text-[10px] font-black flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-100 ml-1"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="pb-3 md:hidden">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="w-full flex items-center justify-between h-10 px-4 bg-slate-50 border border-slate-300 rounded-lg text-slate-400 text-sm cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[#ff6a00] shrink-0" />
                <span className="text-slate-400 text-sm">Search Product</span>
              </div>
              <span className="px-3 py-1 rounded-md bg-[#ff6a00] text-white text-xs font-bold shrink-0">
                Search
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── MOBILE NAVIGATION DRAWER ── */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative ml-auto w-4/5 max-w-xs h-full bg-white border-l border-slate-200 p-5 flex flex-col justify-between overflow-y-auto shadow-2xl">
            <div className="space-y-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                  <Image
                    src={BRAND.logo}
                    alt={BRAND.displayName}
                    width={130}
                    height={36}
                    className="h-8 w-auto object-contain"
                  />
                </Link>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1.5 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Search */}
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-500 text-sm text-left"
              >
                <Search className="w-4 h-4 text-[#ff6a00]" />
                <span>Search products...</span>
              </button>

              {/* Navigation Links */}
              <div className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Shop
                </p>
                <Link
                  href="/shop"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#ff6a00] hover:bg-orange-50"
                >
                  ⚡ Electronic Components
                </Link>
                <Link
                  href="/projects"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center px-3.5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:text-[#ff6a00] hover:bg-orange-50"
                >
                  📦 Project Kits
                </Link>
                <Link
                  href="/shop?deals=true"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-bold bg-orange-50 text-[#ff6a00] border border-orange-200"
                >
                  <span>🔥 Today&apos;s Deals</span>
                  <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-[#ff6a00] text-white">
                    HOT
                  </span>
                </Link>

                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-4 mb-1 pt-2 border-t border-slate-100">
                  Services
                </p>
                {categories.map((cat) => (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm text-slate-600 hover:text-[#ff6a00] hover:bg-orange-50"
                  >
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>

              {/* Admin & Account Links */}
              <div className="pt-4 border-t border-slate-200 space-y-2">
                {user?.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-[#ff6a00] bg-orange-50 border border-orange-200 font-bold"
                  >
                    <ShieldAlert className="w-4 h-4" />
                    <span>Admin Console</span>
                  </Link>
                )}

                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsAuthModalOpen(true);
                  }}
                  className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-slate-100 text-left font-medium"
                >
                  <User className="w-4 h-4 text-[#ff6a00]" />
                  <span>{user ? user.name : "Login / Sign Up"}</span>
                </button>

                <Link
                  href="/account/wishlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-sm text-slate-700 hover:bg-slate-100 font-medium"
                >
                  <Heart className="w-4 h-4 text-[#ff6a00]" />
                  <span>Wishlist {wishlist.length > 0 ? `(${wishlist.length})` : ""}</span>
                </Link>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 text-center">
              <p className="text-xs text-slate-400">{BRAND.displayName} • Same-Day Campus Dispatch</p>
              <p className="text-xs text-[#ff6a00] font-semibold mt-1">+91 70326 35858</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;