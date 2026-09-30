"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  id: string;
  image: string;
  title: string;
  href: string;
}

const SLIDES: Slide[] = [
  {
    id: "slide-deals",
    image: "/banners/banner-deals.jpg",
    title: "Innovate. Build. Create. — Up to 45% Off on Electronics & Maker Gear",
    href: "/shop?category=development-boards",
  },
  {
    id: "slide-campus",
    image: "/banners/banner-campus.jpg",
    title: "10-30 Min FastCampus Hostel Delivery for Engineering Students",
    href: "/shop",
  },
  {
    id: "slide-kits",
    image: "/banners/banner-kits.jpg",
    title: "Engineer The Future — Capstone Robotics & IoT Project Kits",
    href: "/projects",
  },
];

export function HeroBannerSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number>(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const current = SLIDES[currentIndex];

  return (
    <div className="w-full bg-slate-100 relative select-none overflow-hidden border-b border-slate-200">
      <div
        className="relative w-full min-h-[420px] sm:min-h-[460px] lg:min-h-[500px] overflow-hidden flex items-center group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const diff = touchStartX.current - e.changedTouches[0].clientX;
          if (diff > 50) nextSlide();
          if (diff < -50) prevSlide();
        }}
      >
        {/* Full-width Clickable Slide Banners with Left Text Overlay & White Gradient */}
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Image */}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover object-center w-full h-full"
            />

            {/* 100% Solid White Left Panel to completely block & zero out baked-in background text */}
            <div className="absolute inset-y-0 left-0 w-full sm:w-3/5 lg:w-[52%] bg-white z-10 pointer-events-none" />
            <div className="absolute inset-y-0 left-0 sm:left-[52%] w-full sm:w-40 bg-gradient-to-r from-white via-white/90 to-transparent z-10 pointer-events-none" />

            {/* Hero Text Content Container */}
            <div className="relative z-20 max-w-7xl mx-auto h-full px-6 sm:px-12 flex flex-col justify-center items-start space-y-3 sm:space-y-4">
              {/* Fix 2: Modern Black Ribbon Pill Badge (Replaces old pixelated seal) */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white font-bold text-xs sm:text-sm shadow-md">
                <span>🔥 Up to 45% OFF</span>
              </div>

              {/* Fix 1: Single Clean Bold Heading (56px bold) */}
              <h1 className="text-3xl sm:text-5xl lg:text-[56px] font-black text-slate-900 tracking-tight leading-none">
                INNOVATE. BUILD. CREATE.
              </h1>

              {/* Fix 1: Single 18px Grey Subheading */}
              <p className="text-sm sm:text-base lg:text-[18px] text-slate-600 font-medium max-w-xl leading-relaxed">
                High-Quality Components, Microcontrollers & Rapid Campus Delivery.
              </p>

              {/* Fix 1: Single Solid Orange Shop Now Button */}
              <div className="pt-2">
                <Link
                  href={slide.href}
                  className="px-6 py-3.5 bg-[#ff6a00] hover:bg-[#ea580c] text-white font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-[#ff6a00]/25 inline-flex items-center gap-2 transition-all hover:scale-103 active:scale-95 cursor-pointer"
                >
                  <span>Shop Now</span>
                  <span className="text-lg">→</span>
                </Link>
              </div>

              {/* Fix 7: 3 Small Trust Badges under Hero Text */}
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 font-semibold">
                <span className="flex items-center gap-1 text-slate-700">
                  <span className="text-emerald-600 font-bold">✓</span> Free shipping over ₹499
                </span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span className="flex items-center gap-1 text-slate-700">
                  <span className="text-emerald-600 font-bold">✓</span> Same day campus dispatch
                </span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span className="flex items-center gap-1 text-slate-700">
                  <span className="text-emerald-600 font-bold">✓</span> 100% Genuine Components
                </span>
              </div>
            </div>
          </div>
        ))}

        {/* Left Arrow Button (Flipkart Style Circular Glass Button) */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            prevSlide();
          }}
          className="absolute left-3 sm:left-8 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center transition-all hover:scale-108 active:scale-95 cursor-pointer shadow-xl border border-slate-200"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-slate-800" />
        </button>

        {/* Right Arrow Button (Flipkart Style Circular Glass Button) */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            nextSlide();
          }}
          className="absolute right-3 sm:right-8 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 hover:bg-white text-slate-800 flex items-center justify-center transition-all hover:scale-108 active:scale-95 cursor-pointer shadow-xl border border-slate-200"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-slate-800" />
        </button>

        {/* Amazon-style Bottom Gradient Fade to #eaeded */}
        <div className="absolute inset-x-0 bottom-0 h-24 sm:h-36 bg-gradient-to-t from-[#eaeded] via-[#eaeded]/60 to-transparent pointer-events-none z-20" />

        {/* Bottom Pagination Dots */}
        <div className="absolute bottom-4 sm:bottom-6 inset-x-0 z-30 flex items-center justify-center gap-2">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setCurrentIndex(idx);
              }}
              className={`transition-all duration-300 rounded-full cursor-pointer ${
                idx === currentIndex
                  ? "w-7 sm:w-9 h-2.5 bg-[#ff6a00] shadow-sm"
                  : "w-2.5 h-2.5 bg-slate-400/80 hover:bg-slate-700"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default HeroBannerSlider;
