"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useApp } from "@/context/AppContext";
import {
  Sparkles, Send, Bot, Cpu, Layers, Wrench, RefreshCw, ShoppingBag, ExternalLink,
  Zap, Code2, ShieldCheck, ArrowRight, CheckCircle2, Clock, HelpCircle, FileText, ChevronRight
} from "lucide-react";
import { MatchedProduct } from "@/lib/ai/types";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  matchedProducts?: MatchedProduct[];
}

const SUGGESTED_PROMPTS = [
  {
    label: "⚡ Compare ESP32 vs Arduino",
    prompt: "Which microcontroller should I choose for an IoT smart agriculture project?",
  },
  {
    label: "📦 Generate BOM for Smart Dustbin",
    prompt: "Generate a full component BOM list for an automatic ultrasonic smart dustbin.",
  },
  {
    label: "🔌 HC-SR04 Pinout to ESP32",
    prompt: "What is the correct pinout and resistor divider to connect HC-SR04 ultrasonic sensor to ESP32?",
  },
  {
    label: "🛠️ Gerber & 3D Printing Quote",
    prompt: "How do I upload Gerber ZIP files for PCB fabrication and STL for 3D printed sensor enclosures?",
  },
];

export default function AIPage() {
  const { addToCart, addToast, user } = useApp();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init-1",
      role: "assistant",
      content: `👋 Welcome to **PAI (Partsly Engineering AI)** — your 24/7 cloud-hosted hardware copilot.\n\nI can help you select microcontrollers, generate project BOMs, check pinout diagrams, or find genuine parts stocked at campus hubs. What are you building today?`,
      timestamp: "Just now",
    },
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [remainingDaily, setRemainingDaily] = useState<number | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking]);

  // Load user conversation history on mount
  useEffect(() => {
    fetch("/api/ai/conversations")
      .then((res) => res.json())
      .then((data) => {
        if (data.conversations && data.conversations.length > 0) {
          const firstConv = data.conversations[0];
          setConversationId(firstConv.id);
          if (firstConv.messages && firstConv.messages.length > 0) {
            setMessages(
              firstConv.messages.map((m: any) => ({
                id: m.id,
                role: m.role,
                content: m.content,
                timestamp: new Date(m.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                matchedProducts: m.metadata?.matchedProducts || [],
              }))
            );
          }
        }
      })
      .catch(() => {});
  }, []);

  const handleSendMessage = async (customPrompt?: string) => {
    const text = (customPrompt || inputQuery).trim();
    if (!text || isThinking) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery("");
    setIsThinking(true);

    try {
      const response = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: text,
          conversationId,
          messages: messages.map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch response from PAI Cloud API.");
      }

      if (data.conversationId) setConversationId(data.conversationId);
      if (data.remainingDaily !== undefined) setRemainingDaily(data.remainingDaily);

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.message,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        matchedProducts: data.matchedProducts || [],
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      addToast(err.message || "PAI AI service encountered an error", "error");
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `⚠️ **PAI Status Notice**: Partsly AI service is temporarily re-connecting. Your store, cart, and project services remain fully operational.\n\n*Error details: ${err.message}*`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f6f8] text-slate-900 selection:bg-[#ff6a00] selection:text-white flex flex-col justify-between">
      
      {/* ── TOP HEADER BAR (Amazon / Flipkart Style) ── */}
      <header className="border-b border-slate-200 bg-white/95 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 py-3.5 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#ff6a00] flex items-center justify-center text-white shadow-sm font-black">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-black text-slate-900 tracking-tight">
                PAI — Partsly Hardware Assistant
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-mono font-bold flex items-center gap-1 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Live Stock Connected
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Instant hardware component selection, BOM generator & campus delivery helper
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          {remainingDaily !== null && (
            <span className="text-xs text-slate-500 font-mono">
              Daily Quota: <strong className="text-[#ff6a00]">{remainingDaily}</strong> left
            </span>
          )}
          <Link
            href="/shop"
            className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 border border-slate-200 transition-colors shadow-xs"
          >
            ← Back to Store
          </Link>
        </div>
      </header>

      {/* ── MAIN CHAT STREAM CONTAINER ── */}
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-6 flex flex-col justify-between space-y-6">
        
        {/* Quick Suggested Action Pills */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {SUGGESTED_PROMPTS.map((sug, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(sug.prompt)}
              className="p-3 rounded-2xl bg-white hover:bg-orange-50/80 border border-slate-200 hover:border-[#ff6a00] text-left transition-all shadow-xs cursor-pointer group"
            >
              <div className="text-xs font-bold text-slate-800 group-hover:text-[#ff6a00] transition-colors leading-snug">
                {sug.label}
              </div>
            </button>
          ))}
        </div>

        {/* Message Stream */}
        <div className="space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[95%] sm:max-w-[88%] p-4 sm:p-5 rounded-2xl leading-relaxed text-sm whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-[#ff6a00] text-white font-medium rounded-tr-none shadow-sm"
                    : "bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-sm"
                }`}
              >
                {msg.content}

                {/* Embedded Amazon/Flipkart Real Product Cards */}
                {msg.matchedProducts && msg.matchedProducts.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-slate-200 space-y-3">
                    <div className="text-xs font-mono font-bold text-[#ff6a00] uppercase tracking-wider flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-[#ff6a00]" />
                      <span>Verified Stock in Partsly Store</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {msg.matchedProducts.map((prod) => (
                        <div
                          key={prod.id}
                          className="bg-slate-50/80 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between space-y-3 group hover:border-[#ff6a00] hover:bg-white transition-all shadow-xs"
                        >
                          <div className="flex items-start gap-3">
                            <div className="relative w-20 h-20 rounded-xl bg-white border border-slate-200 overflow-hidden shrink-0 shadow-xs p-1.5">
                              <Image
                                src={prod.image}
                                alt={prod.name}
                                fill
                                className="object-contain p-1"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-bold text-slate-900 group-hover:text-[#ff6a00] transition-colors line-clamp-2 leading-snug">
                                {prod.name}
                              </div>
                              <div className="mt-1 flex items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-mono text-[10px] font-bold">
                                  IN STOCK
                                </span>
                                <span className="text-[10px] text-slate-400 font-mono">
                                  SKU: {prod.sku}
                                </span>
                              </div>
                              <div className="flex items-baseline gap-2 mt-2">
                                <span className="text-base font-black text-slate-900">₹{prod.price}</span>
                                {prod.mrp > prod.price && (
                                  <>
                                    <span className="text-xs text-slate-400 line-through">₹{prod.mrp}</span>
                                    <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                                      {Math.round(((prod.mrp - prod.price) / prod.mrp) * 100)}% OFF
                                    </span>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-3 border-t border-slate-200">
                            <button
                              onClick={() => {
                                addToCart({
                                  variantId: prod.sku,
                                  name: prod.name,
                                  price: prod.price,
                                  image: prod.image,
                                  quantity: 1,
                                  openDrawer: true,
                                });
                                addToast(`Added ${prod.name} to cart!`, "success");
                              }}
                              className="flex-1 py-2.5 px-4 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] text-white font-black text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
                            >
                              <ShoppingBag className="w-4 h-4" />
                              <span>Add to Cart</span>
                            </button>

                            <Link
                              href={`/products/${prod.slug}`}
                              target="_blank"
                              className="p-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition-colors cursor-pointer shadow-xs"
                              title="View Product Details"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <span className="text-[10px] text-slate-400 mt-1 px-2 font-mono">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {/* Thinking Animation */}
          {isThinking && (
            <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-white border border-slate-200 text-slate-600 text-xs w-fit shadow-xs">
              <div className="w-4 h-4 rounded-full border-2 border-[#ff6a00] border-t-transparent animate-spin" />
              <span className="font-semibold text-slate-700">Partsly Assistant searching catalog & pinouts...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ── INPUT BOX FOOTER (Amazon Style) ── */}
        <div className="pt-4 sticky bottom-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2 bg-white border-2 border-slate-300 focus-within:border-[#ff6a00] rounded-2xl p-1.5 shadow-lg transition-all"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask Partsly Assistant: 'ESP32 plant watering BOM', 'HC-SR04 pinout', 'Arduino vs ESP32'..."
              className="flex-1 bg-transparent px-3.5 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isThinking}
              className="px-6 py-3 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] disabled:opacity-40 text-white font-black text-xs flex items-center gap-2 transition-all cursor-pointer shadow-sm shrink-0"
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-2 text-[10px] text-slate-500 text-center font-mono flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Powered by Partsly Cloud AI • Grounded in Live Campus Inventory</span>
          </div>
        </div>

      </main>

    </div>
  );
}
