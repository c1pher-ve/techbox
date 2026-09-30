"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Wrench, ShieldAlert, Sparkles, Clock, MessageSquare, Mail, Phone, Lock, RefreshCw, ArrowRight } from "lucide-react";
import { MAINTENANCE_CONFIG } from "@/config/maintenance";

export default function MaintenancePage() {
  const [emailInput, setEmailInput] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleNotifyMe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setIsSubscribed(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between selection:bg-[#ff6a00] selection:text-black relative overflow-hidden font-sans">
      {/* Dynamic Background Glow Graphic Lines */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#ff6a00]/20 via-amber-500/10 to-transparent blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />

      {/* ─── HEADER BAR ────────────────────────────────────────────────────────── */}
      <header className="relative z-20 max-w-7xl mx-auto w-full px-6 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center p-1.5 shadow-lg">
            <Image
              src="/logo.png"
              alt="Partsly Logo"
              width={36}
              height={36}
              className="object-contain"
            />
          </div>
          <span className="font-extrabold text-lg text-white tracking-tight">PARTSLY</span>
        </div>

        <Link
          href="/login"
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-xs font-semibold text-slate-300 transition-all"
        >
          <Lock className="w-3.5 h-3.5 text-[#ff6a00]" />
          <span>Staff Login</span>
        </Link>
      </header>

      {/* ─── MAIN CONTENT ─────────────────────────────────────────────────────── */}
      <main className="relative z-20 max-w-3xl mx-auto px-6 py-12 text-center space-y-8 my-auto">
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/90 border border-[#ff6a00]/40 text-[#ff6a00] text-xs font-mono font-bold shadow-xl animate-pulse">
          <Wrench className="w-4 h-4 text-[#ff6a00]" />
          <span>SCHEDULED PLATFORM UPGRADE IN PROGRESS</span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
          We&apos;re Upgrading Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff6a00] to-amber-400">
            Hardware & Engineering Hub
          </span>
        </h1>

        {/* Subtitle Message */}
        <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
          {MAINTENANCE_CONFIG.message}
        </p>

        {/* Estimated Status Card */}
        <div className="p-6 sm:p-8 rounded-3xl bg-slate-900/80 border border-slate-800 backdrop-blur-md shadow-2xl max-w-xl mx-auto space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 text-xs font-mono">
            <span className="text-slate-400">System Status:</span>
            <span className="text-emerald-400 font-bold flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>Catalog Refresh in Progress</span>
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left pt-1">
            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-1">
              <div className="text-[10px] text-slate-500 uppercase font-mono">Status</div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#ff6a00]" />
                <span>{MAINTENANCE_CONFIG.estimatedBackTime}</span>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-1">
              <div className="text-[10px] text-slate-500 uppercase font-mono">Emergency Orders</div>
              <div className="text-xs font-bold text-white flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp Active</span>
              </div>
            </div>
          </div>

          {/* Email Notification Subscribe Form */}
          <div className="pt-3">
            {isSubscribed ? (
              <div className="p-3 rounded-2xl bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                ✓ Thank you! We will notify you immediately as soon as we launch back online.
              </div>
            ) : (
              <form onSubmit={handleNotifyMe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter email to get notified when back online..."
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#ff6a00]"
                />
                <button
                  type="submit"
                  className="py-2.5 px-5 rounded-xl bg-[#ff6a00] hover:bg-[#ff7a1a] text-black font-extrabold text-xs shadow-md transition-all shrink-0 cursor-pointer"
                >
                  Notify Me
                </button>
              </form>
            )}
          </div>
        </div>

        {/* WhatsApp Direct Help Link */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-xs font-semibold text-slate-400 pt-2">
          <span>Need an urgent project kit or component for viva today?</span>
          <a
            href={`https://wa.me/91${MAINTENANCE_CONFIG.whatsappSupportNumber}?text=Hi%20Partsly%20Team,%20I%20need%20urgent%20components%20during%20maintenance`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold inline-flex items-center gap-1.5 shadow-md transition-all"
          >
            <MessageSquare className="w-4 h-4 fill-white text-emerald-600" />
            <span>Chat on WhatsApp (+91 70326 35858)</span>
          </a>
        </div>
      </main>

      {/* ─── FOOTER BAR ────────────────────────────────────────────────────────── */}
      <footer className="relative z-20 max-w-7xl mx-auto w-full px-6 py-8 text-center text-xs text-slate-500 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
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
