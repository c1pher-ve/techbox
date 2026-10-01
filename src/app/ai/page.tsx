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
    <div className="min-h-screen bg-[#080808] text-white selection:bg-[#ff6a00] selection:text-white flex flex-col justify-between">
      
      {/* ── TOP HEADER BAR ── */}
      <header className="border-b border-neutral-800 bg-[#111111]/90 backdrop-blur-md sticky top-0 z-40 px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#ff6a00] to-[#ea580c] flex items-center justify-center text-white shadow-lg shadow-[#ff6a00]/30 font-black">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-black text-white tracking-tight">
                PAI — Partsly Engineering AI
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-bold flex items-center gap-1 border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                24/7 Cloud Active
              </span>
            </div>
            <p className="text-xs text-neutral-400">
              Hardware copilot for component selection, pinouts, BOM generation & campus stock lookup
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3">
          {remainingDaily !== null && (
            <span className="text-xs text-neutral-400 font-mono">
              Daily Quota: <strong className="text-[#ff6a00]">{remainingDaily}</strong> left
            </span>
          )}
          <Link
            href="/shop"
            className="px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-xs font-bold text-neutral-200 border border-neutral-700 transition-colors"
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
              className="p-3 rounded-2xl bg-[#111111] hover:bg-[#171717] border border-neutral-800 hover:border-[#ff6a00]/50 text-left transition-all hover:scale-[1.02] cursor-pointer group"
            >
              <div className="text-xs font-bold text-neutral-200 group-hover:text-[#ff6a00] transition-colors leading-snug">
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
                className={`max-w-[92%] sm:max-w-[85%] p-4 rounded-3xl leading-relaxed text-sm whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-[#ff6a00] text-white font-semibold rounded-br-none shadow-lg shadow-[#ff6a00]/20"
                    : "bg-[#111111] text-neutral-200 border border-neutral-800 rounded-bl-none shadow-md"
                }`}
              >
                {msg.content}

                {/* Embedded Real Partsly Product Cards */}
                {msg.matchedProducts && msg.matchedProducts.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-neutral-800/80 space-y-3">
                    <div className="text-xs font-mono font-bold text-[#ff6a00] uppercase tracking-wider flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-[#ff6a00]" />
                      <span>Verified In Stock at Partsly Store</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {msg.matchedProducts.map((prod) => (
                        <div
                          key={prod.id}
                          className="bg-[#161616] border border-neutral-800 rounded-2xl p-3.5 flex flex-col justify-between space-y-3 group hover:border-[#ff6a00] transition-all shadow-md"
                        >
                          <div className="flex items-start gap-3">
                            <div className="relative w-16 h-16 rounded-xl bg-white border border-neutral-700 overflow-hidden shrink-0 shadow-sm p-1">
                              <Image
                                src={prod.image}
                                alt={prod.name}
                                fill
                                className="object-contain p-1"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-xs font-bold text-white group-hover:text-[#ff6a00] transition-colors line-clamp-2 leading-snug">
                                {prod.name}
                              </div>
                              <div className="text-[10px] text-neutral-400 font-mono mt-1">
                                SKU: <span className="text-neutral-300 font-semibold">{prod.sku}</span>
                              </div>
                              <div className="flex items-baseline gap-2 mt-1">
                                <span className="text-sm font-black text-white">₹{prod.price}</span>
                                {prod.mrp > prod.price && (
                                  <span className="text-[11px] text-neutral-500 line-through">₹{prod.mrp}</span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-2.5 border-t border-neutral-800">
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
                              className="flex-1 py-2 px-3.5 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] text-white font-extrabold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md shadow-[#ff6a00]/25 active:scale-95"
                            >
                              <ShoppingBag className="w-3.5 h-3.5" />
                              <span>Add to Cart</span>
                            </button>

                            <Link
                              href={`/products/${prod.slug}`}
                              target="_blank"
                              className="p-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white border border-neutral-800 transition-colors cursor-pointer"
                              title="View Product"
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

              <span className="text-[10px] text-neutral-500 mt-1 px-2 font-mono">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {/* Thinking Animation */}
          {isThinking && (
            <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-[#111111] border border-neutral-800 text-neutral-400 text-xs w-fit">
              <div className="w-4 h-4 rounded-full border-2 border-[#ff6a00] border-t-transparent animate-spin" />
              <span className="font-mono text-neutral-300">PAI Engine analyzing catalog & schema...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* ── INPUT BOX FOOTER ── */}
        <div className="pt-4 sticky bottom-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2.5 bg-[#111111] border border-neutral-800 focus-within:border-[#ff6a00] rounded-2xl p-2 shadow-2xl transition-colors"
          >
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask PAI: 'ESP32 plant watering BOM', 'HC-SR04 pinout', 'Arduino vs ESP32'..."
              className="flex-1 bg-transparent px-3 py-2 text-sm text-white placeholder-neutral-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim() || isThinking}
              className="px-5 py-3 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] disabled:opacity-40 text-white font-black text-xs flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#ff6a00]/25 shrink-0"
            >
              <span>Send</span>
              <Send className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-2 text-[10px] text-neutral-500 text-center font-mono flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Powered by Partsly Cloud AI • 100% Grounded in Live Campus Inventory</span>
          </div>
        </div>

      </main>

    </div>
  );
}
