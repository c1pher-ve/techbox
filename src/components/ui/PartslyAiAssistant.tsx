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
          className="flex items-center gap-2.5 p-2.5 sm:px-4 sm:py-3 rounded-2xl bg-black hover:bg-neutral-900 text-white font-extrabold text-xs shadow-2xl border border-neutral-800 hover:border-[#ff6a00]/50 transition-all hover:scale-105 active:scale-95 cursor-pointer group"
          title="Partsly AI Assistant"
        >
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#ff6a00] to-[#ea580c] flex items-center justify-center text-white shadow-md shadow-[#ff6a00]/30 group-hover:rotate-12 transition-transform shrink-0">
            <Sparkles className="w-4 h-4 fill-white" />
          </div>
          <div className="text-left hidden sm:block">
            <div className="text-xs font-black tracking-tight text-white flex items-center gap-1.5">
              <span>Partsly AI Assistant</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>
            <div className="text-[10px] text-neutral-400 font-normal">Component & Delivery Help</div>
          </div>
        </button>
      )}

      {/* Main Chat Panel Modal */}
      {isOpen && (
        <div className="w-[360px] sm:w-[410px] h-[560px] bg-[#0a0a0a] border border-neutral-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300 text-white">
          
          {/* Header */}
          <div className="p-4 bg-black text-white flex items-center justify-between border-b border-neutral-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff6a00] to-[#ea580c] flex items-center justify-center text-white shadow-md shadow-[#ff6a00]/30">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-white flex items-center gap-1.5">
                  <span>Partsly AI Hardware Copilot</span>
                  <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 text-[9px] font-mono border border-emerald-500/30">v2.5 AI</span>
                </div>
                <div className="text-[10px] text-neutral-400">Instant Pinout, BOM & Order Assistance</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-neutral-400 hover:text-white rounded-xl hover:bg-neutral-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick AI Suggestions Carousel */}
          <div className="p-2.5 bg-[#121212] border-b border-neutral-800 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {AI_SUGGESTIONS.map((sug) => {
              const Icon = sug.icon;
              return (
                <button
                  key={sug.id}
                  onClick={() => handleSendMessage(sug.prompt)}
                  className="px-2.5 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-neutral-200 hover:text-white text-[11px] font-bold shrink-0 flex items-center gap-1.5 border border-neutral-800 hover:border-[#ff6a00]/40 transition-all cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5 text-[#ff6a00]" />
                  <span>{sug.label}</span>
                </button>
              );
            })}
          </div>

          {/* Messages Stream */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs bg-[#0a0a0a]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl leading-relaxed whitespace-pre-wrap ${
                    msg.sender === "user"
                      ? "bg-[#ff6a00] text-white font-semibold rounded-br-none shadow-md shadow-[#ff6a00]/20"
                      : "bg-[#141414] text-neutral-200 border border-neutral-800 rounded-bl-none shadow-xs"
                  }`}
                >
                  {msg.text}

                  {/* AI Component Recommendation Card */}
                  {msg.recommendedComponent && (
                    <div className="mt-3 p-3 rounded-2xl bg-[#1a1a1a] border border-neutral-800 space-y-2.5 text-white">
                      <div className="flex items-center justify-between text-[11px] font-mono font-bold text-[#ff6a00] uppercase tracking-wider">
                        <span className="flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5" /> Matched Component
                        </span>
                        <span>₹{msg.recommendedComponent.price}</span>
                      </div>
                      <div className="text-xs font-bold text-white leading-snug">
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
                        className="w-full py-2 px-3 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] text-white font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md shadow-[#ff6a00]/20"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add to Cart • ₹{msg.recommendedComponent.price}</span>
                      </button>
                    </div>
                  )}

                  {/* Action Link Button */}
                  {msg.actionUrl && (
                    <div className="mt-2.5 pt-2 border-t border-neutral-800">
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

                <span className="text-[9px] text-neutral-500 mt-1 px-1 font-mono">
                  {msg.timestamp}
                </span>
              </div>
            ))}

            {/* AI Thinking Animation */}
            {isThinking && (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#141414] border border-neutral-800 text-neutral-400 text-xs w-fit">
                <div className="w-4 h-4 rounded-full border-2 border-[#ff6a00] border-t-transparent animate-spin" />
                <span className="font-bold text-neutral-300">Partsly AI Copilot is thinking...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Box Footer */}
          <div className="p-3 bg-black border-t border-neutral-800">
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
                className="flex-1 bg-[#141414] border border-neutral-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#ff6a00] transition-colors"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isThinking}
                className="p-2.5 rounded-xl bg-[#ff6a00] hover:bg-[#ea580c] disabled:opacity-40 text-white font-bold transition-all cursor-pointer shadow-md shadow-[#ff6a00]/20"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
            <div className="mt-2 text-[10px] text-neutral-500 text-center font-medium flex items-center justify-center gap-1 font-mono">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>Powered by Partsly Cloud AI • 24/7 Active</span>
            </div>
          </div>

        </div>
      )}
    </div>
  );
}

