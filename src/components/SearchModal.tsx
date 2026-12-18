"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { StoreDialog } from "./StoreDialog";
import { PRODUCTS } from "@/data/products";
import { useStore } from "@/context/StoreContext";

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen, formatPrice } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.filter((p) => !p.sold).slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        (p.scriptTitle && p.scriptTitle.toLowerCase().includes(q)) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.specs.origin.toLowerCase().includes(q) ||
        p.specs.materials.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <StoreDialog title="Search archive" onDismiss={() => setIsSearchOpen(false)}>
      <div
        className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto px-4 py-8 sm:pt-20"
        onClick={() => setIsSearchOpen(false)}
      >
        <div
          className="animate-modal-in w-full max-w-2xl border border-[#C4C5CB]/25 bg-[#070707] p-6 text-[#FFFFFF]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-[#C4C5CB]/25 pb-3">
            <input
              type="text"
              data-initial-focus
              aria-label="Search pieces, gemstones, or origins"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search pieces, gemstones, or origins..."
              className="w-full bg-transparent text-sm text-[#FFFFFF] placeholder-[#C4C5CB] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              className="ml-4 text-[10px] tracking-[0.16em] text-[#C4C5CB] uppercase transition-colors hover:text-[#FFFFFF]"
            >
              Close
            </button>
          </div>

          <div className="mt-5 grid max-h-[60vh] grid-cols-1 gap-4 overflow-y-auto sm:grid-cols-2">
            {results.length === 0 && <p role="status" className="text-sm text-[#C4C5CB]">No pieces found. Try a different name or gemstone.</p>}
            {results.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                onClick={() => setIsSearchOpen(false)}
                className="flex items-center gap-3 border border-[#C4C5CB]/20 bg-[#111111] p-2.5 transition-colors hover:border-white/30"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-14 w-14 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[11px] font-medium tracking-[0.08em] uppercase">
                    {product.scriptTitle
                      ? `${product.scriptTitle} ${product.title}`
                      : product.title}
                  </p>
                  <p className="truncate text-[10px] text-[#C4C5CB]">
                    {product.subtitle}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#D4C08B]">
                    {product.sold ? "SOLD" : formatPrice(product.priceUsd, true)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </StoreDialog>
  );
}
