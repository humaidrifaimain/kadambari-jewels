"use client";

import React, { createContext, useContext, useState } from "react";
import { Product } from "@/data/products";

export type CurrencyCode = "USD" | "GBP" | "EUR" | "INR";

const CURRENCY_RATES: Record<CurrencyCode, { symbol: string; rate: number }> = {
  USD: { symbol: "$", rate: 1 },
  GBP: { symbol: "£", rate: 0.79 },
  EUR: { symbol: "€", rate: 0.92 },
  INR: { symbol: "₹", rate: 84.5 },
};

export interface CartItem {
  product: Product;
}

interface StoreContextValue {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (slug: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  formatPrice: (priceUsd: number, includeCode?: boolean) => string;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  const addToCart = (product: Product) => {
    if (product.sold || product.stock === 0) return;
    setCart((prev) => {
      const exists = prev.some((item) => item.product.slug === product.slug);
      if (exists) return prev;
      return [...prev, { product }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (slug: string) => {
    setCart((prev) => prev.filter((item) => item.product.slug !== slug));
  };

  const clearCart = () => setCart([]);

  const formatPrice = (priceUsd: number, includeCode = false) => {
    const { symbol, rate } = CURRENCY_RATES[currency];
    const converted = Math.round(priceUsd * rate);
    const formatted = `${symbol}${converted.toLocaleString("en-US")}`;
    return includeCode ? `${formatted} ${currency}` : formatted;
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        isMobileMenuOpen,
        setIsMobileMenuOpen,
        currency,
        setCurrency,
        formatPrice,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within StoreProvider");
  }
  return ctx;
}
