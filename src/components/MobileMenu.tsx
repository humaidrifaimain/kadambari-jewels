"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { StoreDialog } from "./StoreDialog";
import { CurrencyCode, useStore } from "@/context/StoreContext";

const CURRENCIES: CurrencyCode[] = ["USD", "GBP", "EUR", "INR"];

export function MobileMenu() {
  const pathname = usePathname() ?? "/";
  const {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    setIsCartOpen,
    setIsSearchOpen,
    cart,
    currency,
    setCurrency,
  } = useStore();

  if (!isMobileMenuOpen) return null;

  const close = () => setIsMobileMenuOpen(false);
  const mobileLinkClass = (href: string, base: string) =>
    pathname === href
      ? `${base} text-[#FFFFFF] underline underline-offset-8 decoration-[#FFFFFF]`
      : base;

  return (
    <StoreDialog title="Mobile navigation" onDismiss={close}>
      <div
        className="animate-modal-in fixed inset-0 z-50 flex flex-col justify-between gap-6 overflow-y-auto bg-[#070707] p-6 text-[#FFFFFF]"
      >
        <div className="flex items-center justify-between border-b border-[#C4C5CB]/20 pb-4">
          <Link
            href="/"
            onClick={close}
            aria-label="Kadambari home"
            className="inline-flex items-center"
          >
            <img
              src="/images/kadambari-logo.png"
              alt="Kadambari"
              width={689}
              height={302}
              className="h-9 w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            onClick={close}
            className="text-[11px] tracking-[0.16em] text-[#C4C5CB] uppercase transition-colors hover:text-[#FFFFFF]"
          >
            Close
          </button>
        </div>

        <nav className="my-auto flex flex-col gap-5 text-center">
          <Link
            href="/collections"
            onClick={close}
            aria-current={pathname === "/collections" ? "page" : undefined}
            className={mobileLinkClass(
              "/collections",
              "text-lg tracking-[0.18em] uppercase transition-colors hover:text-[#D4C08B]"
            )}
          >
            All Collections
          </Link>
          <Link
            href="/collections/central-asia"
            onClick={close}
            aria-current={pathname === "/collections/central-asia" ? "page" : undefined}
            className={mobileLinkClass(
              "/collections/central-asia",
              "text-sm tracking-[0.16em] text-[#C4C5CB] uppercase transition-colors hover:text-[#FFFFFF]"
            )}
          >
            Central Asia
          </Link>
          <Link
            href="/collections/south-asia"
            onClick={close}
            aria-current={pathname === "/collections/south-asia" ? "page" : undefined}
            className={mobileLinkClass(
              "/collections/south-asia",
              "text-sm tracking-[0.16em] text-[#C4C5CB] uppercase transition-colors hover:text-[#FFFFFF]"
            )}
          >
            South Asia
          </Link>
          <Link
            href="/collections/east-asia"
            onClick={close}
            aria-current={pathname === "/collections/east-asia" ? "page" : undefined}
            className={mobileLinkClass(
              "/collections/east-asia",
              "text-sm tracking-[0.16em] text-[#C4C5CB] uppercase transition-colors hover:text-[#FFFFFF]"
            )}
          >
            East Asia
          </Link>
          <Link
            href="/collections/connoisseurs-collection"
            onClick={close}
            aria-current={
              pathname === "/collections/connoisseurs-collection" ? "page" : undefined
            }
            className={mobileLinkClass(
              "/collections/connoisseurs-collection",
              "text-sm tracking-[0.16em] text-[#C4C5CB] uppercase transition-colors hover:text-[#FFFFFF]"
            )}
          >
            Connoisseur&apos;s Collection
          </Link>
          <Link
            href="/collections/sold-archive"
            onClick={close}
            aria-current={pathname === "/collections/sold-archive" ? "page" : undefined}
            className={mobileLinkClass(
              "/collections/sold-archive",
              "text-sm tracking-[0.16em] text-[#C4C5CB] uppercase transition-colors hover:text-[#FFFFFF]"
            )}
          >
            Sold Archive
          </Link>
          <div className="mx-auto my-2 h-px w-16 bg-white/15" />
          <Link
            href="/about"
            onClick={close}
            aria-current={pathname === "/about" ? "page" : undefined}
            className={mobileLinkClass(
              "/about",
              "text-xs tracking-[0.16em] text-[#C4C5CB] uppercase transition-colors hover:text-[#FFFFFF]"
            )}
          >
            About
          </Link>
          <Link
            href="/shipping-returns"
            onClick={close}
            aria-current={pathname === "/shipping-returns" ? "page" : undefined}
            className={mobileLinkClass(
              "/shipping-returns",
              "text-xs tracking-[0.16em] text-[#C4C5CB] uppercase transition-colors hover:text-[#FFFFFF]"
            )}
          >
            Shipping &amp; Returns
          </Link>
          <Link
            href="/contact"
            onClick={close}
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={mobileLinkClass(
              "/contact",
              "text-xs tracking-[0.16em] text-[#C4C5CB] uppercase transition-colors hover:text-[#FFFFFF]"
            )}
          >
            Contact
          </Link>
        </nav>

        <div className="space-y-4 border-t border-[#C4C5CB]/20 pt-4">
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                close();
                setIsSearchOpen(true);
              }}
              className="rounded-full border border-white/25 px-4 py-1.5 text-[10px] tracking-[0.14em] uppercase transition-colors hover:border-[#FFFFFF] active:scale-[0.98]"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => {
                close();
                setIsCartOpen(true);
              }}
              className="rounded-full border border-white/25 px-4 py-1.5 text-[10px] tracking-[0.14em] uppercase transition-colors hover:border-[#FFFFFF] active:scale-[0.98]"
            >
              Bag ({cart.length})
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-[10px] tracking-[0.14em]">
            {CURRENCIES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-2 py-0.5 transition-colors ${
                  currency === code
                    ? "border border-[#FFFFFF]/50 text-[#FFFFFF]"
                    : "text-[#C4C5CB] hover:text-[#FFFFFF]"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>
      </div>
    </StoreDialog>
  );
}
