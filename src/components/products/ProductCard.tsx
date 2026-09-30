"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/lib/data";
import { useApp } from "@/context/AppContext";
import { Heart, Star, Check, Plus, Minus, Eye } from "lucide-react";
import { QuickViewModal } from "./QuickViewModal";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, updateCartQuantity, removeFromCart, cart, toggleWishlist, isInWishlist } =
    useApp();
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const defaultVariant = product.variants[0];
  const isWished = isInWishlist(product.id);

  const cartItem = cart.find(
    (item) =>
      item.variantId === defaultVariant?.id ||
      (item.productId === product.id && !item.isKit)
  );
  const cartQty = cartItem?.quantity || 0;

  return (
    <>
      <div
        className="group relative flex flex-col rounded-2xl bg-white border border-slate-200 hover:shadow-lg hover:border-slate-300 transition-all duration-300 overflow-hidden"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Discount Badge (top-left) */}
        {defaultVariant?.discount > 0 && (
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-[#ff6a00] text-white shadow-sm">
              {defaultVariant.discount}% OFF
            </span>
          </div>
        )}

        {/* Wishlist Heart (top-right) */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className={`absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full transition-all shadow-sm cursor-pointer ${
            isWished
              ? "bg-red-50 text-red-500 border border-red-200"
              : "bg-white/90 text-slate-400 hover:text-red-400 border border-slate-200"
          }`}
          title={isWished ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart className={`w-4 h-4 ${isWished ? "fill-red-500 text-red-500" : ""}`} />
        </button>

        {/* Product Image */}
        <Link
          href={`/products/${product.slug}`}
          className="relative block w-full aspect-square bg-[#F5F7FA] overflow-hidden"
        >
          <Image
            src={product.images[0] || "/placeholder.png"}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            className="object-contain p-5 group-hover:scale-105 transition-transform duration-300 ease-out"
          />

          {/* Quick View on Hover */}
          <div
            className={`absolute inset-x-3 bottom-3 transition-all duration-200 ${
              isHovered
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-2 pointer-events-none"
            }`}
          >
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsQuickViewOpen(true);
              }}
              className="w-full py-2 px-3 bg-white/95 hover:bg-white text-slate-800 text-[11px] font-bold rounded-xl flex items-center justify-center gap-1.5 shadow-md border border-slate-200 transition-all cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-slate-500" />
              <span>Quick View</span>
            </button>
          </div>
        </Link>

        {/* Product Info */}
        <div className="p-4 flex flex-col flex-1">
          {/* Name */}
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#ff6a00] transition-colors line-clamp-2 leading-snug mb-1">
              {product.name}
            </h3>
          </Link>

          {/* Short desc / brand */}
          <p className="text-xs text-slate-500 line-clamp-1 mb-2">
            {product.brand ? `${product.brand}` : "Campus Fast Dispatch"}
            {product.description ? ` • ${product.description.slice(0, 40)}` : ""}
          </p>

          {/* Stars + Review Count */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-3.5 h-3.5 ${
                    star <= Math.round(product.rating || 4)
                      ? "text-amber-400 fill-amber-400"
                      : "text-slate-200 fill-slate-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-slate-500">({product.reviewCount || 12})</span>
          </div>

          {/* Price Row + Add/Stepper */}
          <div className="flex items-center justify-between gap-2 mt-auto">
            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-black text-slate-900">
                  ₹{defaultVariant?.price || 0}
                </span>
                {defaultVariant?.mrp > defaultVariant?.price && (
                  <span className="text-xs text-slate-400 line-through">
                    ₹{defaultVariant.mrp}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-semibold">
                <Check className="w-3 h-3 shrink-0" />
                <span>In Stock</span>
              </div>
            </div>

            {/* Add to Cart / Stepper */}
            {cartQty === 0 ? (
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  addToCart({
                    product,
                    variant: defaultVariant,
                    quantity: 1,
                    openDrawer: false,
                  });
                }}
                className="px-3 py-1.5 rounded-lg bg-white hover:bg-orange-50 text-[#ff6a00] border-2 border-[#ff6a00] hover:border-orange-600 text-[11px] font-black transition-all flex items-center gap-1 active:scale-95 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
                <span>ADD</span>
              </button>
            ) : (
              <div
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="flex items-center rounded-lg bg-[#ff6a00] text-white font-black text-xs shadow-sm overflow-hidden"
              >
                <button
                  onClick={() => {
                    if (cartQty <= 1) {
                      removeFromCart(cartItem!.id);
                    } else {
                      updateCartQuantity(cartItem!.id, cartQty - 1);
                    }
                  }}
                  className="px-2.5 py-1.5 hover:bg-orange-700 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5 stroke-[3]" />
                </button>
                <span className="px-2 font-black text-xs select-none min-w-[20px] text-center">
                  {cartQty}
                </span>
                <button
                  onClick={() => {
                    updateCartQuantity(cartItem!.id, cartQty + 1);
                  }}
                  className="px-2.5 py-1.5 hover:bg-orange-700 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[3]" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isQuickViewOpen && (
        <QuickViewModal
          product={product}
          isOpen={isQuickViewOpen}
          onClose={() => setIsQuickViewOpen(false)}
        />
      )}
    </>
  );
}

export default ProductCard;