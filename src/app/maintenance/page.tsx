"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wrench,
  Clock,
  MessageSquare,
  Lock,
  Zap,
  CheckCircle2,
  Terminal,
  Activity,
  ArrowRight,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { MAINTENANCE_CONFIG } from "@/config/maintenance";

const MAINTENANCE_STEPS = [
  "Optimizing Hyderabad Logistics & Pin Code Courier Tiers...",
  "Syncing 2,000+ Hardware ICs, Sensors & Dev Boards...",
  "Calibrating High-Precision 3D Printers & PCB Mills...",
  "Finalizing Instant Razorpay & Scan & Pay Payment Engines...",
];

export default function MaintenancePage() {
  const [emailInput, setEmailInput] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [progressPercent, setProgressPercent] = useState(85);
  const [stepIndex, setStepIndex] = useState(0);

  // Cycle Maintenance Ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % MAINTENANCE_STEPS.length);
      setProgressPercent((prev) => (prev >= 96 ? 85 : prev + 2));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const handleNotifyMe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setIsSubscribed(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between selection:bg-[#ff6a00] selection:text-white relative overflow-hidden font-sans">
      {/* Soft Ambient Radial Orange Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#ff6a00]/15 via-amber-300/10 to-transparent blur-3xl rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-sky-200/40 blur-3xl rounded-full pointer-events-none z-0" />

      {/* ─── HEADER BAR ────────────────────────────────────────────────────────── */}
      <header className="relative z-20 max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200 flex items-center justify-center p-1.5 shadow-xs group-hover:scale-105 transition-transform">
            <Image src="/logo.png" alt="Partsly Logo" width={36} height={36} className="object-contain" />
          </div>
          <span className="font-black text-xl text-slate-900 tracking-tight">PARTSLY</span>
        </Link>

        <Link
          href="/login"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/80 hover:bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-all shadow-xs group"
        >
          <Lock className="w-3.5 h-3.5 text-[#ff6a00] group-hover:rotate-12 transition-transform" />
          <span>Staff Login</span>
        </Link>
      </header>

      {/* ─── MAIN WHITE GLASSMORPHISM CONTENT ───────────────────────────────────── */}
      <main className="relative z-20 max-w-3xl mx-auto px-6 py-8 text-center space-y-8 my-auto">
        {/* Pulsing Wrench Hub */}
        <div className="relative inline-flex items-center justify-center">
          <div className="w-20 h-20 rounded-3xl bg-white border-2 border-[#ff6a00]/40 flex items-center justify-center text-[#ff6a00] shadow-xl shadow-[#ff6a00]/15 relative z-10">
            <Wrench className="w-9 h-9 text-[#ff6a00] animate-spin" style={{ animationDuration: "14s" }} />
          </div>
        </div>

        {/* Orange Status Pill */}
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#ff6a00] text-xs font-mono font-bold shadow-2xs">
            <Zap className="w-3.5 h-3.5 text-[#ff6a00] animate-pulse" />
            <span>🔥 SCHEDULED PLATFORM UPGRADE IN PROGRESS</span>
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none">
          PARTSLY IS UNDERGOING <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6a00] to-amber-600">
            SCHEDULED UPGRADES
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
          {MAINTENANCE_CONFIG.message}
        </p>

        {/* WHITE FROSTED GLASS CARD */}
        <div className="p-6 sm:p-10 rounded-3xl bg-white/80 backdrop-blur-2xl border border-slate-200/80 shadow-[0_20px_60px_rgba(0,0,0,0.06)] max-w-xl mx-auto space-y-6 text-left relative overflow-hidden">
          {/* Progress Bar Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-600 font-semibold flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-[#ff6a00] animate-pulse" />
                <span>Catalog & Logistics Sync</span>
              </span>
              <span className="text-[#ff6a00] font-black">{progressPercent}% COMPLETE</span>
            </div>

            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-[#ff6a00] to-amber-500 rounded-full shadow-xs"
              />
            </div>
          </div>

          {/* Terminal Task Ticker */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 font-mono text-xs flex items-start gap-2.5 text-slate-700 shadow-inner">
            <Terminal className="w-4 h-4 text-[#ff6a00] shrink-0 mt-0.5" />
            <div className="leading-tight font-medium">
              {MAINTENANCE_STEPS[stepIndex]}
            </div>
          </div>

          {/* Metric Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
              <div className="text-[10px] text-slate-500 uppercase font-mono font-semibold">Estimated Re-launch</div>
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#ff6a00]" />
                <span>{MAINTENANCE_CONFIG.estimatedBackTime}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
              <div className="text-[10px] text-slate-500 uppercase font-mono font-semibold">Urgent Student Orders</div>
              <div className="text-xs font-bold text-emerald-700 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>WhatsApp Active</span>
              </div>
            </div>
          </div>

          {/* Email Subscription Form */}
          <div className="pt-2 border-t border-slate-100">
            {isSubscribed ? (
              <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>We will email you immediately as soon as we launch back online!</span>
              </div>
            ) : (
              <form onSubmit={handleNotifyMe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter email to get notified on launch..."
                  className="flex-1 bg-white border border-slate-300 focus:border-[#ff6a00] rounded-xl px-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none transition-colors shadow-2xs"
                />
                <button
                  type="submit"
                  className="py-2.5 px-5 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] text-white font-extrabold text-xs shadow-md transition-all shrink-0 cursor-pointer flex items-center gap-1"
                >
                  <span>Notify Me</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* WhatsApp Direct Runner Line */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs font-semibold text-slate-600">
          <span>Need urgent viva components or project kits today?</span>
          <a
            href={`https://wa.me/91${MAINTENANCE_CONFIG.whatsappSupportNumber}?text=Hi%20Partsly%20Team,%20I%20need%20urgent%20components%20during%20maintenance`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold inline-flex items-center gap-1.5 shadow-md transition-all hover:scale-102 active:scale-95"
          >
            <MessageSquare className="w-4 h-4 fill-white text-emerald-600" />
            <span>Chat on WhatsApp (+91 70326 35858)</span>
          </a>
        </div>
      </main>

      {/* ─── FOOTER BAR ────────────────────────────────────────────────────────── */}
      <footer className="relative z-20 max-w-7xl mx-auto w-full px-6 py-6 text-center text-xs text-slate-500 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>© 2026 Partsly. All rights reserved. Campus Hardware & Electronics Hub.</div>
        <div className="flex items-center gap-4 text-slate-600">
          <a href={`mailto:${MAINTENANCE_CONFIG.supportEmail}`} className="hover:text-[#ff6a00] transition-colors">
            {MAINTENANCE_CONFIG.supportEmail}
          </a>
        </div>
      </footer>
    </div>
  );
}
