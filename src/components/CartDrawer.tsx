"use client";

import React from "react";
import Link from "next/link";
import { StoreDialog } from "./StoreDialog";
import { conciergeDraft } from "@/lib/concierge";
import { CurrencyCode, useStore } from "@/context/StoreContext";

const CURRENCIES: CurrencyCode[] = ["USD", "GBP", "EUR", "INR"];

export function CartDrawer() {
  const {
    cart,
    removeFromCart,
    isCartOpen,
    setIsCartOpen,
    currency,
    setCurrency,
    formatPrice,
  } = useStore();

  if (!isCartOpen) return null;

  const subtotalUsd = cart.reduce((acc, item) => acc + item.product.priceUsd, 0);

  const closeDrawer = () => {
    setIsCartOpen(false);
  };

  return (
    <StoreDialog title="Shopping cart" onDismiss={closeDrawer}>
      <div
        className="fixed inset-0 z-50 flex justify-end"
        onClick={closeDrawer}
      >
        <div
          className="animate-drawer-in flex h-full w-full max-w-md flex-col border-l border-white/15 bg-[#0D0C0B] p-6 text-[#F2EFE9]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-xs font-medium tracking-[0.2em] uppercase">
              Curated Bag ({cart.length})
            </h2>
            <button
              type="button"
              onClick={closeDrawer}
              aria-label="Close cart"
              className="text-xs tracking-[0.15em] text-[#A8A29A] uppercase transition-colors hover:text-[#F2EFE9]"
            >
              Close
            </button>
          </div>

          {/* Multi-currency selector (Shopify Markets parity) */}
          <div className="mt-4 flex items-center justify-between border-b border-white/10 pb-3 text-[10px] tracking-[0.14em] uppercase">
            <span className="text-[#A8A29A]">Currency</span>
            <div className="flex gap-2">
              {CURRENCIES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`px-2 py-0.5 transition-colors ${
                    currency === code
                      ? "border border-[#F2EFE9]/60 text-[#F2EFE9]"
                      : "text-[#A8A29A] hover:text-[#F2EFE9]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-6">
            {cart.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-xs tracking-[0.12em] text-[#A8A29A] uppercase">
                  Your curated bag is empty
                </p>
                <Link
                  href="/collections"
                  onClick={closeDrawer}
                  className="mt-5 inline-block rounded-full border border-white/30 px-6 py-2 text-[10px] tracking-[0.16em] uppercase transition-colors hover:border-[#F2EFE9] active:scale-[0.98]"
                >
                  Explore Collections
                </Link>
              </div>
            ) : (
              <ul className="space-y-5">
                {cart.map(({ product }) => (
                  <li
                    key={product.slug}
                    className="flex gap-4 border-b border-white/10 pb-5"
                  >
                    <img
                      src={product.image}
                      alt={product.title}
                      className="h-20 w-20 bg-[#141312] object-cover"
                    />
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={closeDrawer}
                          className="text-xs font-medium tracking-[0.08em] uppercase transition-colors hover:text-[#C96B52]"
                        >
                          {product.scriptTitle
                            ? `${product.scriptTitle} ${product.title}`
                            : product.title}
                        </Link>
                        <p className="mt-0.5 text-[10px] text-[#A8A29A]">
                          {product.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="whitespace-nowrap text-xs text-[#F2EFE9]">
                          {formatPrice(product.priceUsd, true)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.slug)}
                          className="text-[10px] tracking-[0.1em] text-[#A8A29A] uppercase transition-colors hover:text-[#C96B52]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {cart.length > 0 && (
            <div className="border-t border-white/10 pt-4">
              <div className="mb-4 flex items-center justify-between gap-3 text-xs">
                <span className="tracking-[0.14em] text-[#A8A29A] uppercase">
                  Estimated subtotal
                </span>
                <span className="whitespace-nowrap font-medium text-[#F2EFE9]">
                  {formatPrice(subtotalUsd, true)}
                </span>
              </div>
              <a
                href={conciergeDraft("Private purchase inquiry", [
                  "Hello Kadambari, I would like to inquire about:",
                  ...cart.map(({ product }) => "- " + product.title + " (" + product.slug + "): " + formatPrice(product.priceUsd, true)),
                  "Estimated subtotal: " + formatPrice(subtotalUsd, true),
                ].join("\n"))}
                className="block w-full rounded-full bg-[#F0ECE4] py-3 text-center text-[10px] font-medium tracking-[0.18em] text-[#0D0C0B] uppercase transition-opacity duration-150 hover:opacity-90"
              >
                Email the Concierge
              </a>
              <p className="mt-2 text-center text-[10px] text-[#A8A29A]">Opens an email draft. No payment or reservation is made here.</p>
            </div>
          )}
        </div>
      </div>
    </StoreDialog>
  );
}
