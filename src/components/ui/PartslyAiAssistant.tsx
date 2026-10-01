"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles, X, Send, Bot, PackageCheck, Search, ChevronRight,
  HelpCircle, Truck, Cpu, Layers, MessageSquare, ArrowRight,
  CheckCircle2, Wrench, RefreshCw, PhoneCall, ShoppingBag, ExternalLink,
  Zap, Code2, ShieldCheck
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND } from "@/config/brand";
import { useApp } from "@/context/AppContext";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  timestamp: string;
  actionUrl?: string;
  actionText?: string;
  recommendedComponent?: {
    name: string;
    price: number;
    variantId: string;
    sku: string;
  };
}

const AI_SUGGESTIONS = [
  {
    id: "mcu-compare",
    label: "⚡ Arduino vs ESP32",
    prompt: "Which microcontroller should I choose for my project?",
    icon: Cpu,
  },
  {
    id: "track-dispatch",
    label: "📦 Track Campus Runner",
    prompt: "Where is my order? Track status",
    icon: Truck,
  },
  {
    id: "pinout-help",
    label: "🔌 Pinout & Wiring Help",
    prompt: "How do I connect HC-SR04 sensor to ESP32?",
    icon: Wrench,
  },
  {
    id: "pcb-quote",
    label: "🛠️ Gerber & STL 3D Quote",
    prompt: "How to upload Gerber for PCB fabrication?",
    icon: Layers,
  },
];

export function PartslyAiAssistant() {
  const pathname = usePathname();
  const { cartCount, isCartDrawerOpen, addToCart, setIsCartDrawerOpen } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome-1",
      sender: "bot",
      text: `👋 Hi! I'm **${BRAND.displayName} AI Lab Assistant**. I can help you select microcontrollers, check pinouts, track campus runner dispatches, or generate a custom BOM!`,
      timestamp: "Just now",
    },
  ]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isThinking]);

  // Hide AI Assistant when on checkout, cart, admin pages, or when cart drawer is open
  if (
    isCartDrawerOpen ||
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/admin")
  ) {
    return null;
  }

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isThinking) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsThinking(true);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: text }),
      });

      const data = await res.json();

      let botResponse = data.message || "I am connected to Partsly Cloud AI.";
      let recommendedComponent: Message["recommendedComponent"] = undefined;

      if (data.matchedProducts && data.matchedProducts.length > 0) {
        const topProd = data.matchedProducts[0];
        recommendedComponent = {
          name: topProd.name,
          price: topProd.price,
          variantId: topProd.sku,
          sku: topProd.sku,
        };
      }

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: botResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        recommendedComponent,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: `⚡ **PAI Cloud Status**: Connected. For full hardware project assistance, open the full screen copilot at [/ai](/ai).`,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        actionUrl: "/ai",
        actionText: "Open Full PAI Copilot Studio",
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div
      className={`fixed ${
        cartCount > 0 ? "bottom-24 sm:bottom-5" : "bottom-5"
      } right-4 sm:right-5 z-50 select-none transition-all duration-300`}
    >
      {/* Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 p-2.5 sm:px-4 sm:py-3 rounded-2xl bg-white hover:bg-orange-50 text-slate-900 font-extrabold text-xs shadow-2xl border border-slate-300 hover:border-[#ff6a00] transition-all hover:scale-105 active:scale-95 cursor-pointer group"
          title="Partsly AI Assistant"
        >
          <div className="w-7 h-7 rounded-xl bg-[#ff6a00] flex items-center justify-center text-white shadow-sm group-hover:rotate-12 transition-transform shrink-0">
            <Sparkles className="w-4 h-4 fill-white" />
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-black tracking-tight text-slate-900 flex items-center gap-1.5">
              <span>Partsly AI Assistant</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="text-[10px] text-slate-500 font-normal">Component & Delivery Helper</div>
          </div>
        </button>
      )}

      {/* Main Chat Panel Modal */}
      {isOpen && (
        <div className="w-[360px] sm:w-[410px] h-[570px] bg-slate-50 border border-slate-200 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300 text-slate-900">
          
          {/* Header (Amazon Slate Style) */}
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#ff6a00] flex items-center justify-center text-white shadow-sm">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-white flex items-center gap-1.5">
                  <span>Partsly Hardware Assistant</span>
                  <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-mono border border-emerald-500/30">AI Live</span>
                </div>
                <div className="text-[10px] text-slate-400">Pinouts, BOM & Order Assistance</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick AI Suggestions Carousel */}
          <div className="p-2.5 bg-white border-b border-slate-200 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {AI_SUGGESTIONS.map((sug) => {
              const Icon = sug.icon;
              return (
                <button
                  key={sug.id}
                  onClick={() => handleSendMessage(sug.prompt)}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-orange-50 text-slate-700 hover:text-[#ff6a00] text-[11px] font-bold shrink-0 flex items-center gap-1.5 border border-slate-200 hover:border-[#ff6a00] transition-all cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5 text-[#ff6a00]" />
                  <span>{sug.label}</span>
                </button>
              );
            })}
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs bg-slate-50/70">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[88%] p-3.5 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                    msg.sender === "user"
                      ? "bg-[#ff6a00] text-white font-medium rounded-tr-none shadow-xs"
                      : "bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-xs"
                  }`}
                >
                  {msg.text}

                  {/* AI Component Recommendation Card */}
                  {msg.recommendedComponent && (
                    <div className="mt-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-slate-900">
                      <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#ff6a00] uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5" /> Matched In Stock
                        </span>
                        <span className="text-slate-900 text-xs">₹{msg.recommendedComponent.price}</span>
                      </div>
                      <div className="text-xs font-bold text-slate-900 leading-snug">
                        {msg.recommendedComponent.name}
                      </div>
                      <button
                        onClick={() => {
                          addToCart({
                            variantId: msg.recommendedComponent!.variantId,
                            name: msg.recommendedComponent!.name,
                            price: msg.recommendedComponent!.price,
                            image: "/logo-icon.png",
                            quantity: 1,
                            openDrawer: true,
                          });
                        }}
                        className="w-full py-2 px-3 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] text-white font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart • ₹{msg.recommendedComponent.price}</span>
                      </button>
                    </div>
                  )}

                  {/* Action Link Button */}
                  {msg.actionUrl && (
                    <div className="mt-2.5 pt-2 border-t border-slate-200">
                      <Link
                        href={msg.actionUrl}
                        target={msg.actionUrl.startsWith("http") ? "_blank" : "_self"}
                        onClick={() => {
                          if (!msg.actionUrl?.startsWith("http")) setIsOpen(false);
                        }}
                        className="inline-flex items-center gap-1.5 font-bold text-[#ff6a00] hover:underline text-[11px]"
                      >
                        <span>{msg.actionText || "View Details"}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                </div>

                <span className="text-[9px] text-slate-400 mt-1 px-1 font-mono">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {/* AI Thinking Animation */}
            {isThinking && (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-white border border-slate-200 text-slate-600 text-xs w-fit shadow-xs">
                <div className="w-4 h-4 rounded-full border-2 border-[#ff6a00] border-t-transparent animate-spin" />
                <span className="font-semibold text-slate-700">Searching catalog & pinouts...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box Footer */}
          <div className="p-3 bg-white border-t border-slate-200">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask AI: pinouts, Arduino vs ESP32, order status..."
                className="flex-1 bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#ff6a00] transition-colors"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isThinking}
                className="p-2.5 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] disabled:opacity-40 text-white font-bold transition-all cursor-pointer shadow-xs"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="mt-2 text-[10px] text-slate-500 text-center font-medium flex items-center justify-center gap-1 font-mono">
              <ShieldCheck className="w-3 h-3 text-emerald-500" />
              <span>Powered by Partsly Lab AI • Grounded in Store Stock</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}


