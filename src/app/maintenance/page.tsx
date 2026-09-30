"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Wrench,
  ShieldAlert,
  Sparkles,
  Clock,
  MessageSquare,
  Lock,
  Cpu,
  Zap,
  CheckCircle2,
  Terminal,
  Activity,
  ArrowRight,
  Layers,
  Printer,
  HardDrive,
  Check,
} from "lucide-react";
import { MAINTENANCE_CONFIG } from "@/config/maintenance";

const FLOATING_CHIPS = [
  { text: "⚡ ESP32-WROOM-32", delay: 0, x: "-35vw", y: "-20vh" },
  { text: "🔌 Arduino Uno R3", delay: 1.5, x: "32vw", y: "-15vh" },
  { text: "🛠️ Thermal Repasting", delay: 0.8, x: "-30vw", y: "25vh" },
  { text: "🖨️ 3D Enclosure Mill", delay: 2.2, x: "35vw", y: "20vh" },
  { text: "📦 Hyderabad Hub Logistics", delay: 1.2, x: "0vw", y: "-35vh" },
];

const MAINTENANCE_STEPS = [
  "Optimizing Hyderabad Logistics & Pin Code Courier Tiers...",
  "Syncing 2,000+ Hardware ICs, Sensors & Dev Boards...",
  "Calibrating High-Precision 3D Printers & PCB Mills...",
  "Finalizing Instant Razorpay & Scan & Pay Payment Engines...",
];

export default function MaintenancePage() {
  const [emailInput, setEmailInput] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [progressPercent, setProgressPercent] = useState(78);
  const [stepIndex, setStepIndex] = useState(0);

  // Live Maintenance Ticker & Progress Animation
  useEffect(() => {
    const interval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % MAINTENANCE_STEPS.length);
      setProgressPercent((prev) => (prev >= 95 ? 78 : prev + 3));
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
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-[#ff6a00] selection:text-black relative overflow-hidden font-sans">
      {/* Dynamic Background Animated Glow Orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-[#ff6a00]/25 via-amber-500/15 to-transparent blur-3xl rounded-full pointer-events-none z-0"
      />

      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-cyan-500/15 blur-3xl rounded-full pointer-events-none z-0"
      />

      {/* Floating Interactive Microcontroller Badges */}
      {FLOATING_CHIPS.map((chip, i) => (
        <motion.div
          key={chip.text}
          initial={{ opacity: 0, y: 0 }}
          animate={{
            opacity: [0.4, 0.8, 0.4],
            y: [0, -15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            delay: chip.delay,
            ease: "easeInOut",
          }}
          style={{ left: "50%", top: "50%", x: chip.x, y: chip.y }}
          className="hidden md:inline-flex absolute z-10 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-mono font-semibold shadow-xl backdrop-blur-md pointer-events-none"
        >
          {chip.text}
        </motion.div>
      ))}

      {/* ─── HEADER BAR ────────────────────────────────────────────────────────── */}
      <header className="relative z-20 max-w-7xl mx-auto w-full px-6 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center p-1.5 shadow-lg group-hover:scale-105 transition-transform">
            <Image src="/logo.png" alt="Partsly Logo" width={36} height={36} className="object-contain" />
          </div>
          <span className="font-extrabold text-xl text-white tracking-tight">PARTSLY</span>
        </Link>

        <Link
          href="/login"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 hover:text-white transition-all shadow-md group"
        >
          <Lock className="w-3.5 h-3.5 text-[#ff6a00] group-hover:rotate-12 transition-transform" />
          <span>Staff Console Login</span>
        </Link>
      </header>

      {/* ─── MAIN ANIMATED CONTENT ─────────────────────────────────────────────── */}
      <main className="relative z-20 max-w-4xl mx-auto px-6 py-8 text-center space-y-8 my-auto">
        {/* Pulsing Radar Icon Hub */}
        <div className="relative inline-flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
            className="absolute inset-0 rounded-full bg-[#ff6a00]/30 blur-sm"
          />
          <div className="w-20 h-20 rounded-3xl bg-slate-900 border-2 border-[#ff6a00]/60 flex items-center justify-center text-[#ff6a00] shadow-2xl shadow-[#ff6a00]/30 relative z-10">
            <Wrench className="w-9 h-9 animate-spin" style={{ animationDuration: "12s" }} />
          </div>
        </div>

        {/* Animated Pill Badge */}
        <div>
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-[#ff6a00]/40 text-[#ff6a00] text-xs font-mono font-bold shadow-xl">
            <Zap className="w-3.5 h-3.5 text-[#ff6a00] animate-pulse" />
            <span>SYSTEM UPGRADE IN PROGRESS</span>
          </span>
        </div>

        {/* Hero Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-none">
          We&apos;re Upgrading Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6a00] via-amber-400 to-orange-500">
            Hardware & Engineering Hub
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {MAINTENANCE_CONFIG.message}
        </p>

        {/* LIVE TERMINAL & PROGRESS CARD */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl shadow-2xl max-w-xl mx-auto space-y-6 text-left relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ff6a00]/10 blur-2xl rounded-full pointer-events-none" />

          {/* Live Progress Bar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-[#ff6a00] animate-pulse" />
                <span>Platform Optimization</span>
              </span>
              <span className="text-[#ff6a00] font-bold">{progressPercent}% COMPLETE</span>
            </div>

            <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-[#ff6a00] to-amber-400 rounded-full shadow-lg shadow-[#ff6a00]/50"
              />
            </div>
          </div>

          {/* Rotating Live Terminal Output */}
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 font-mono text-xs flex items-start gap-2.5 shadow-inner">
            <Terminal className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <AnimatePresence mode="wait">
              <motion.div
                key={stepIndex}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.3 }}
                className="text-slate-300 leading-tight"
              >
                {MAINTENANCE_STEPS[stepIndex]}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Status Metric Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1">
              <div className="text-[10px] text-slate-500 uppercase font-mono font-semibold">Estimated Re-launch</div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#ff6a00]" />
                <span>{MAINTENANCE_CONFIG.estimatedBackTime}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-1">
              <div className="text-[10px] text-slate-500 uppercase font-mono font-semibold">Urgent Student Orders</div>
              <div className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>WhatsApp Runner Active</span>
              </div>
            </div>
          </div>

          {/* Email Subscription Form */}
          <div className="pt-2 border-t border-slate-800/80">
            {isSubscribed ? (
              <div className="p-3.5 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>We will email you instantly when the store is back live!</span>
              </div>
            ) : (
              <form onSubmit={handleNotifyMe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter email to get notified on launch..."
                  className="flex-1 bg-slate-950 border border-slate-700 focus:border-[#ff6a00] rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  className="py-2.5 px-5 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] text-white font-extrabold text-xs shadow-lg shadow-[#ff6a00]/25 transition-all shrink-0 cursor-pointer flex items-center gap-1"
                >
                  <span>Notify Me</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* WhatsApp Direct Runner Line */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs font-semibold text-slate-400">
          <span>Need urgent viva components or project kits today?</span>
          <a
            href={`https://wa.me/91${MAINTENANCE_CONFIG.whatsappSupportNumber}?text=Hi%20Partsly%20Team,%20I%20need%20urgent%20components%20during%20maintenance`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold inline-flex items-center gap-1.5 shadow-lg shadow-emerald-900/30 transition-all hover:scale-102 active:scale-95"
          >
            <MessageSquare className="w-4 h-4 fill-white text-emerald-600" />
            <span>Chat on WhatsApp (+91 70326 35858)</span>
          </a>
        </div>
      </main>

      {/* ─── FOOTER BAR ────────────────────────────────────────────────────────── */}
      <footer className="relative z-20 max-w-7xl mx-auto w-full px-6 py-6 text-center text-xs text-slate-500 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>© 2026 Partsly. All rights reserved. Campus Hardware & Electronics Hub.</div>
        <div className="flex items-center gap-4 text-slate-400">
          <a href={`mailto:${MAINTENANCE_CONFIG.supportEmail}`} className="hover:text-[#ff6a00] transition-colors">
            {MAINTENANCE_CONFIG.supportEmail}
          </a>
        </div>
      </footer>
    </div>
  );
}
