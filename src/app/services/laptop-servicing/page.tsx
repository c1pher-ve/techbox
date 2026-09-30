"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import {
  Laptop,
  Cpu,
  HardDrive,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Wrench,
  Sparkles,
  ArrowRight,
  Plus,
  Trash2,
  Check,
  AlertCircle,
  HelpCircle,
  QrCode,
  Layers,
  Battery,
  Monitor,
  Fan,
  ChevronRight,
} from "lucide-react";
import { PartslyLogo } from "@/components/ui/PartslyLogo";

interface ServicePackage {
  id: string;
  title: string;
  category: "cleaning" | "upgrade" | "screen" | "battery" | "motherboard" | "keyboard";
  description: string;
  price: number;
  timeEstimate: string;
  icon: any;
  popular?: boolean;
}

interface LaptopPart {
  id: string;
  title: string;
  category: "RAM" | "SSD" | "Battery" | "Charger" | "Cooling" | "Thermal";
  specs: string;
  price: number;
  image: string;
  badge?: string;
}

const LAPTOP_BRANDS = [
  { name: "Dell", logo: "💻", popular: true },
  { name: "HP", logo: "💻", popular: true },
  { name: "Lenovo", logo: "💻", popular: true },
  { name: "ASUS (ROG / TUF)", logo: "🎮", popular: true },
  { name: "Acer (Nitro / Predator)", logo: "🎮", popular: true },
  { name: "Apple MacBook", logo: "🍎", popular: true },
  { name: "MSI", logo: "🐉", popular: false },
  { name: "Samsung / LG", logo: "📱", popular: false },
];

const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "repasting_cleaning",
    title: "Deep Dust Cleaning & Thermal Repasting",
    category: "cleaning",
    description: "High-CFM fan dust blowout, Thermal Grizzly Kryonaut Extreme repaste, and thermal pad replacement for instant 15-20°C temperature drop.",
    price: 399,
    timeEstimate: "Same Day (2 - 4 Hours)",
    icon: Fan,
    popular: true,
  },
  {
    id: "ram_upgrade",
    title: "RAM Memory High-Speed Dual-Channel Upgrade",
    category: "upgrade",
    description: "DDR4 / DDR5 RAM module installation, XMP profile tuning, and MemTest86 stability diagnostic.",
    price: 199,
    timeEstimate: "Same Day (1 Hour)",
    icon: Cpu,
    popular: true,
  },
  {
    id: "ssd_expansion",
    title: "NVMe M.2 SSD Super-Speed Expansion & OS Clone",
    category: "upgrade",
    description: "PCIe Gen4 7000MB/s NVMe installation + seamless Windows 11 / Linux OS & data migration.",
    price: 249,
    timeEstimate: "Same Day (2 Hours)",
    icon: HardDrive,
    popular: true,
  },
  {
    id: "screen_replacement",
    title: "Display Panel & Screen Replacement",
    category: "screen",
    description: "144Hz / IPS Full HD or 4K panel replacement with 0 dead-pixel guarantee and color calibration.",
    price: 499,
    timeEstimate: "24 Hours",
    icon: Monitor,
  },
  {
    id: "battery_repair",
    title: "OEM Battery Swap & DC Power Port Repair",
    category: "battery",
    description: "High-density Lithium-ion OEM cell swap, power IC check, and Type-C / DC barrel jack replacement.",
    price: 299,
    timeEstimate: "Same Day (3 Hours)",
    icon: Battery,
  },
  {
    id: "motherboard_chip",
    title: "Motherboard BIOS & Short-Circuit Repair",
    category: "motherboard",
    description: "Micro-soldering, shorted MOSFET replacement, BIOS EEPROM flash, and power delivery IC repair.",
    price: 799,
    timeEstimate: "24 - 48 Hours",
    icon: Wrench,
  },
];

const LAPTOP_PARTS: LaptopPart[] = [
  {
    id: "ram_ddr4_8gb",
    title: "Crucial 8GB DDR4 3200MHz SODIMM RAM",
    category: "RAM",
    specs: "3200MHz CL22 1.2V High Speed",
    price: 1499,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=300&auto=format&fit=crop&q=80",
    badge: "Bestseller",
  },
  {
    id: "ram_ddr4_16gb",
    title: "Corsair Vengeance 16GB DDR4 3200MHz RAM",
    category: "RAM",
    specs: "Dual Rank Performance RAM",
    price: 2799,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "ram_ddr5_16gb",
    title: "Crucial 16GB DDR5 4800MHz SODIMM RAM",
    category: "RAM",
    specs: "Next-Gen DDR5 Laptop Memory",
    price: 3999,
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=300&auto=format&fit=crop&q=80",
    badge: "Next-Gen",
  },
  {
    id: "ssd_nvme_512gb",
    title: "Kingston 512GB M.2 PCIe Gen4 NVMe SSD",
    category: "SSD",
    specs: "Up to 3500 MB/s Read Speed",
    price: 2899,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&auto=format&fit=crop&q=80",
    badge: "Popular",
  },
  {
    id: "ssd_nvme_1tb",
    title: "Crucial P3 Plus 1TB PCIe 4.0 3D NAND NVMe SSD",
    category: "SSD",
    specs: "Up to 5000 MB/s Ultra Fast Read",
    price: 4999,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=300&auto=format&fit=crop&q=80",
    badge: "Top Choice",
  },
  {
    id: "oem_battery_dell_hp",
    title: "OEM High-Capacity Replacement Battery",
    category: "Battery",
    specs: "Dell / HP / Lenovo / ASUS 3-Cell & 4-Cell Grade A",
    price: 2199,
    image: "https://images.unsplash.com/photo-1619725002198-6a689b72f41d?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "charger_65w_90w",
    title: "Original 65W / 90W Smart Power Adapter",
    category: "Charger",
    specs: "Short circuit & over-voltage surge protection",
    price: 1299,
    image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=300&auto=format&fit=crop&q=80",
  },
  {
    id: "thermal_grizzly_1g",
    title: "Thermal Grizzly Kryonaut Thermal Paste (1g)",
    category: "Thermal",
    specs: "12.5 W/mK High Thermal Conductivity",
    price: 699,
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=300&auto=format&fit=crop&q=80",
  },
];

export default function LaptopServicingPage() {
  const router = useRouter();
  const { user, setIsAuthModalOpen, addToast } = useApp();

  // Form Configurator State
  const [selectedBrand, setSelectedBrand] = useState<string>("Dell");
  const [modelNumber, setModelNumber] = useState<string>("");
  const [processorSpecs, setProcessorSpecs] = useState<string>("");
  const [issueDescription, setIssueDescription] = useState<string>("");

  const [selectedServices, setSelectedServices] = useState<ServicePackage[]>([SERVICE_PACKAGES[0]]);
  const [selectedParts, setSelectedParts] = useState<LaptopPart[]>([]);

  // Campus Pickup
  const [collegeName, setCollegeName] = useState(user?.college || "");
  const [pickupPoint, setPickupPoint] = useState("");
  const [hostelBlock, setHostelBlock] = useState(user?.room || "");
  const [deliverySlot, setDeliverySlot] = useState("Evening Slot (4:30 PM - 7:30 PM)");

  // Booking process
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingTicket, setBookingTicket] = useState<{
    ticketNumber: string;
    quoteId: string;
    totalAmount: number;
  } | null>(null);

  // Toggle Services
  const toggleService = (srv: ServicePackage) => {
    if (selectedServices.some((s) => s.id === srv.id)) {
      if (selectedServices.length === 1 && selectedParts.length === 0) {
        addToast("Please keep at least one service or part selected", "warning");
        return;
      }
      setSelectedServices(selectedServices.filter((s) => s.id !== srv.id));
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  // Toggle Parts
  const togglePart = (part: LaptopPart) => {
    if (selectedParts.some((p) => p.id === part.id)) {
      setSelectedParts(selectedParts.filter((p) => p.id !== part.id));
    } else {
      setSelectedParts([...selectedParts, part]);
    }
  };

  // Total Calculation
  const servicesCost = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const partsCost = selectedParts.reduce((sum, p) => sum + p.price, 0);
  const totalCost = servicesCost + partsCost;

  const handleSubmitBooking = async () => {
    if (!user) {
      addToast("Please log in to schedule laptop servicing", "warning");
      setIsAuthModalOpen(true);
      return;
    }

    if (!modelNumber.trim()) {
      addToast("Please enter your laptop model number (e.g. Inspiron 15 / ROG Strix G15)", "error");
      return;
    }

    if (!collegeName.trim() || !pickupPoint.trim()) {
      addToast("Please enter your college name and campus pickup gate", "error");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/services/laptop-servicing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          laptopBrand: selectedBrand,
          laptopModel: modelNumber.trim(),
          serialNumber: processorSpecs.trim() || undefined,
          servicesSelected: selectedServices.map((s) => ({ title: s.title, price: s.price })),
          selectedParts: selectedParts.map((p) => ({ title: p.title, price: p.price, category: p.category })),
          issueDescription: issueDescription.trim() || undefined,
          pickupPoint: `${collegeName.trim()} | ${pickupPoint.trim()} (${hostelBlock.trim()})`,
          deliverySlot,
          estimatedTotal: totalCost,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Could not submit laptop service request");
      }

      setBookingTicket({
        ticketNumber: data.ticketNumber,
        quoteId: data.quoteId,
        totalAmount: data.totalAmount || totalCost,
      });

      addToast(`Booking ${data.ticketNumber} created successfully!`, "success");
    } catch (err: any) {
      addToast(err?.message || "Failed to submit booking", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-[#ff6a00] selection:text-white font-sans">
      {/* ─── HERO HEADER ──────────────────────────────────────────────────────── */}
      <section className="relative pt-12 pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
        {/* Background glow graphics */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gradient-to-b from-[#ff6a00]/10 via-amber-200/10 to-transparent blur-3xl pointer-events-none rounded-full" />

        <div className="relative text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#ff6a00] text-xs font-mono font-bold shadow-2xs">
            <Zap className="w-3.5 h-3.5 text-[#ff6a00] animate-pulse" />
            <span>Campus Express Laptop Repair & Parts Hub</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900 leading-tight">
            Laptop Servicing, Thermal Repasting & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6a00] to-amber-600">Hardware Upgrades</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
            Free 15-minute campus pickup from your hostel or lab. Professional thermal repasting, RAM/SSD speed upgrades, screen replacements & original parts with warranty.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 text-left max-w-4xl mx-auto">
            <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center gap-3">
              <div className="p-2 rounded-xl bg-[#ff6a00]/10 text-[#ff6a00]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Same-Day Turnaround</div>
                <div className="text-[10px] text-slate-500 font-medium">2-4 Hours Average</div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center gap-3">
              <div className="p-2 rounded-xl bg-cyan-50 text-cyan-600">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">6-Month Warranty</div>
                <div className="text-[10px] text-slate-500 font-medium">On All Parts & Repairs</div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center gap-3">
              <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600">
                <Fan className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">Thermal Grizzly</div>
                <div className="text-[10px] text-slate-500 font-medium">Extreme Kryonaut Paste</div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center gap-3">
              <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
                <Laptop className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">1,420+ Repaired</div>
                <div className="text-[10px] text-slate-500 font-medium">Student Laptops Saved</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MAIN CONFIGURATOR GRID ───────────────────────────────────────────── */}
      <section className="pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Form Column (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* STEP 1: LAPTOP BRAND & MODEL */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#ff6a00] text-white font-extrabold text-sm flex items-center justify-center">
                    01
                  </span>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">Select Laptop Brand & Model Specs</h2>
                    <p className="text-xs text-slate-500">Tell us about your machine for precise part compatibility.</p>
                  </div>
                </div>
              </div>

              {/* Brand Selector */}
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-2 font-mono">
                  Select Brand / Manufacturer:
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {LAPTOP_BRANDS.map((b) => (
                    <button
                      key={b.name}
                      type="button"
                      onClick={() => setSelectedBrand(b.name)}
                      className={`p-3 rounded-2xl border text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                        selectedBrand === b.name
                          ? "bg-orange-50 border-[#ff6a00] text-[#ff6a00] shadow-2xs"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{b.logo}</span>
                        <span>{b.name}</span>
                      </span>
                      {selectedBrand === b.name && <CheckCircle2 className="w-4 h-4 text-[#ff6a00]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Model Number & Specifications */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="text-slate-700 block mb-1 font-semibold">
                    Laptop Model Name / Number: *
                  </label>
                  <input
                    type="text"
                    required
                    value={modelNumber}
                    onChange={(e) => setModelNumber(e.target.value)}
                    placeholder="e.g. Inspiron 15 5510 / ROG Strix G15"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ff6a00] shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-slate-700 block mb-1 font-semibold">
                    Processor & Current Specs (Optional):
                  </label>
                  <input
                    type="text"
                    value={processorSpecs}
                    onChange={(e) => setProcessorSpecs(e.target.value)}
                    placeholder="e.g. i7-11800H / Ryzen 7 5800H, 8GB RAM"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ff6a00] shadow-2xs"
                  />
                </div>
              </div>
            </div>

            {/* STEP 2: REPAIR & SERVICE PACKAGES */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#ff6a00] text-white font-extrabold text-sm flex items-center justify-center">
                    02
                  </span>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">Select Required Repairs & Services</h2>
                    <p className="text-xs text-slate-500">Choose one or multiple service packages needed.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {SERVICE_PACKAGES.map((srv) => {
                  const isSelected = selectedServices.some((s) => s.id === srv.id);
                  const IconComponent = srv.icon;
                  return (
                    <div
                      key={srv.id}
                      onClick={() => toggleService(srv)}
                      className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                        isSelected
                          ? "bg-orange-50/80 border-[#ff6a00] text-slate-900 shadow-sm ring-1 ring-[#ff6a00]/30"
                          : "bg-slate-50/60 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100/80"
                      }`}
                    >
                      <div className="flex items-start gap-3.5 flex-1">
                        <div
                          className={`p-2.5 rounded-xl shrink-0 ${
                            isSelected ? "bg-[#ff6a00] text-white" : "bg-slate-200 text-slate-700"
                          }`}
                        >
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-sm text-slate-900">{srv.title}</span>
                            {srv.popular && (
                              <span className="px-2 py-0.5 text-[9px] font-black uppercase rounded-full bg-[#ff6a00] text-white">
                                Student Favorite
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-slate-600 leading-relaxed font-medium">{srv.description}</p>
                          <div className="flex items-center gap-3 text-[10px] text-slate-500 pt-1 font-mono">
                            <span className="flex items-center gap-1 text-emerald-600 font-semibold">
                              <Clock className="w-3 h-3" />
                              <span>{srv.timeEstimate}</span>
                            </span>
                            <span>•</span>
                            <span>Includes Free Diagnostic Report</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-0 border-slate-200">
                        <div className="text-right">
                          <div className="text-[10px] text-slate-500 uppercase font-mono">Labor Fee</div>
                          <div className="text-base font-black text-[#ff6a00]">₹{srv.price}</div>
                        </div>
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center ${
                            isSelected ? "bg-[#ff6a00] text-white" : "border border-slate-300 text-transparent"
                          }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* STEP 3: LAPTOP PARTS & ACCESSORIES ADD-ONS */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#ff6a00] text-white font-extrabold text-sm flex items-center justify-center">
                    03
                  </span>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">Genuine Parts & Upgrade Add-ons</h2>
                    <p className="text-xs text-slate-500">Add genuine RAM, NVMe SSDs, original batteries & chargers.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {LAPTOP_PARTS.map((part) => {
                  const isSelected = selectedParts.some((p) => p.id === part.id);
                  return (
                    <div
                      key={part.id}
                      onClick={() => togglePart(part)}
                      className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? "bg-orange-50/80 border-[#ff6a00] text-slate-900 ring-1 ring-[#ff6a00]/30 shadow-xs"
                          : "bg-slate-50/60 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-100/80"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-[9px] font-extrabold font-mono bg-slate-200 text-slate-800 uppercase">
                          {part.category}
                        </span>
                        {part.badge && (
                          <span className="px-2 py-0.5 rounded text-[9px] font-extrabold bg-[#ff6a00] text-white uppercase">
                            {part.badge}
                          </span>
                        )}
                      </div>

                      <div className="space-y-1 mb-3">
                        <h4 className="font-bold text-xs text-slate-900">{part.title}</h4>
                        <p className="text-[11px] text-slate-500 font-mono">{part.specs}</p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                        <span className="text-sm font-black text-[#ff6a00]">₹{part.price}</span>
                        <span
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 ${
                            isSelected ? "bg-[#ff6a00] text-white" : "bg-slate-200 text-slate-700"
                          }`}
                        >
                          {isSelected ? <Check className="w-3 h-3 stroke-[3]" /> : <Plus className="w-3 h-3" />}
                          <span>{isSelected ? "Added" : "Add Part"}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* STEP 4: CAMPUS PICKUP DETAILS */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-[#ff6a00] text-white font-extrabold text-sm flex items-center justify-center">
                    04
                  </span>
                  <div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">Campus Pickup & Preferred Slot</h2>
                    <p className="text-xs text-slate-500">Campus runner will collect your laptop directly from your gate.</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="text-slate-700 block mb-1 font-semibold">College / University Name: *</label>
                  <input
                    type="text"
                    required
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    placeholder="e.g. SRM / IIT / RVCE / VIT"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ff6a00] shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-slate-700 block mb-1 font-semibold">Campus Pickup Point / Main Gate: *</label>
                  <input
                    type="text"
                    required
                    value={pickupPoint}
                    onChange={(e) => setPickupPoint(e.target.value)}
                    placeholder="e.g. Gate 2 / Tech Park Entrance Porch"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ff6a00] shadow-2xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-slate-700 block mb-1 font-semibold">Hostel Block & Room / Lab Desk:</label>
                  <input
                    type="text"
                    value={hostelBlock}
                    onChange={(e) => setHostelBlock(e.target.value)}
                    placeholder="e.g. Hostel Block B, Room 302"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ff6a00] shadow-2xs"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-slate-700 block mb-2 font-semibold">Runner Pickup Slot:</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {["Morning Slot (10:30 AM - 1:00 PM)", "Evening Slot (4:30 PM - 7:30 PM)"].map((slot) => (
                      <div
                        key={slot}
                        onClick={() => setDeliverySlot(slot)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                          deliverySlot === slot
                            ? "bg-orange-50 border-[#ff6a00] text-[#ff6a00] font-bold shadow-2xs"
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-[#ff6a00]" />
                          <span>{slot}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Summary & Booking Sidebar (4 cols) */}
          <div className="lg:col-span-4 space-y-6 sticky top-24">
            <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-md space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-mono">
                  Service Ticket Breakdown
                </h3>
                <span className="px-2 py-0.5 rounded bg-orange-50 text-[#ff6a00] border border-orange-200 text-[10px] font-mono font-bold">
                  {selectedBrand} Machine
                </span>
              </div>

              {/* Items breakdown list */}
              <div className="space-y-3 text-xs max-h-72 overflow-y-auto pr-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Selected Services:</div>
                {selectedServices.map((s) => (
                  <div key={s.id} className="flex justify-between items-center text-slate-800">
                    <span className="truncate max-w-[200px]">{s.title}</span>
                    <span className="font-mono font-bold text-slate-900">₹{s.price}</span>
                  </div>
                ))}

                {selectedParts.length > 0 && (
                  <>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 pt-2 border-t border-slate-100">
                      Added Parts & Accessories:
                    </div>
                    {selectedParts.map((p) => (
                      <div key={p.id} className="flex justify-between items-center text-slate-700">
                        <span className="truncate max-w-[200px]">{p.title}</span>
                        <span className="font-mono font-bold text-[#ff6a00]">₹{p.price}</span>
                      </div>
                    ))}
                  </>
                )}
              </div>

              {/* Total Calculation */}
              <div className="pt-4 border-t border-slate-100 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Services Labor:</span>
                  <span className="font-mono">₹{servicesCost}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Hardware Parts:</span>
                  <span className="font-mono">₹{partsCost}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Campus Doorstep Pickup:</span>
                  <span className="text-emerald-600 font-bold">FREE (₹0)</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-100 text-sm">
                  <span className="font-bold text-slate-900">Estimated Total:</span>
                  <span className="text-xl font-black text-[#ff6a00]">₹{totalCost}</span>
                </div>
              </div>

              {/* Submit Booking Button */}
              <button
                type="button"
                disabled={isSubmitting}
                onClick={handleSubmitBooking}
                className="w-full py-4 px-6 rounded-2xl bg-[#ff6a00] hover:bg-[#ea580c] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Scheduling Campus Pickup...</span>
                ) : (
                  <>
                    <span>Schedule Laptop Pickup (₹{totalCost})</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
                <div className="flex items-center gap-1.5 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>No upfront payment required to book</span>
                </div>
                <p>Pay via Scan & Pay UPI or Razorpay after runner diagnostics at your campus gate.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── BOOKING CONFIRMATION MODAL ─────────────────────────────────────── */}
      {bookingTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4">
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 text-center shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="px-3 py-1 rounded-full bg-orange-50 text-[#ff6a00] font-mono text-xs font-bold border border-orange-200">
                Ticket #{bookingTicket.ticketNumber}
              </span>
              <h3 className="text-xl font-black text-slate-900 mt-3">Laptop Servicing Scheduled!</h3>
              <p className="text-xs text-slate-600 mt-1">
                Partsly runner will arrive at {pickupPoint || "your campus gate"} during {deliverySlot}.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left text-xs space-y-2">
              <div className="flex justify-between text-slate-600">
                <span>Machine:</span>
                <strong className="text-slate-900">{selectedBrand} {modelNumber}</strong>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Services Booked:</span>
                <strong className="text-slate-900">{selectedServices.length} Selected</strong>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Estimated Total:</span>
                <strong className="text-[#ff6a00] font-mono font-bold text-sm">₹{bookingTicket.totalAmount}</strong>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/account/quotes/${bookingTicket.quoteId}`}
                className="flex-1 py-3 px-4 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] text-white font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-sm"
              >
                <span>Pay / View Ticket Status</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setBookingTicket(null)}
                className="py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
