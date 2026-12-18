"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/context/StoreContext";

interface HeaderProps {
  variant?: "default" | "detail";
}

export function Header({ variant = "default" }: HeaderProps) {
  const pathname = usePathname() ?? "/";
  const { cart, setIsCartOpen, setIsSearchOpen, setIsMobileMenuOpen } =
    useStore();
  const isDetail = variant === "detail";
  const showUtilities = isDetail || cart.length > 0;

  const isCollectionsActive =
    (pathname === "/collections" || pathname.startsWith("/collections/")) &&
    pathname !== "/collections/sold-archive";
  const isArchiveActive = pathname === "/collections/sold-archive";
  const isAboutActive = pathname === "/about";
  const isContactActive = pathname === "/contact";

  const navLinkClass = (active: boolean) =>
    `border-b pb-1 text-[11px] tracking-[0.04em] transition-colors ${
      active
        ? "border-[#D4C08B] text-[#D4C08B]"
        : "border-transparent text-[#FFFFFF]/85 hover:text-[#D4C08B]"
    }`;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#C4C5CB]/30 bg-[#070707]">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 md:px-10">
        {/* Mobile Layout */}
        {isDetail ? (
          <>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-8 w-8 items-center justify-start text-[#FFFFFF] transition-opacity active:opacity-70 md:hidden"
            >
              <svg
                width="18"
                height="12"
                viewBox="0 0 18 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 1H18M0 11H18"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </button>
            <Link
              href="/"
              aria-label="Kadambari home"
              className="inline-flex items-center md:hidden"
            >
              <img
                src="/images/kadambari-logo.png"
                alt="Kadambari"
                width={689}
                height={302}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <div className="w-8 md:hidden" aria-hidden="true" />
          </>
        ) : (
          <>
            <Link
              href="/"
              aria-label="Kadambari home"
              className="inline-flex items-center md:hidden"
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
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-8 w-8 items-center justify-end text-[#FFFFFF] transition-opacity active:opacity-70 md:hidden"
            >
              <svg
                width="18"
                height="12"
                viewBox="0 0 18 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M0 1H18M0 11H18"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              </svg>
            </button>
          </>
        )}

        {/* Desktop Brand */}
        <Link
          href="/"
          aria-label="Kadambari home"
          className="hidden items-center md:inline-flex"
        >
          <img
            src="/images/kadambari-logo.png"
            alt="Kadambari"
            width={689}
            height={302}
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          <Link
            href="/collections"
            aria-current={isCollectionsActive ? "page" : undefined}
            className={navLinkClass(isCollectionsActive)}
          >
            Collections
          </Link>
          <Link
            href="/collections/sold-archive"
            aria-current={isArchiveActive ? "page" : undefined}
            className={navLinkClass(isArchiveActive)}
          >
            Archive
          </Link>
          <Link
            href="/about"
            aria-current={isAboutActive ? "page" : undefined}
            className={navLinkClass(isAboutActive)}
          >
            About
          </Link>
          <Link
            href="/contact"
            aria-current={isContactActive ? "page" : undefined}
            className={navLinkClass(isContactActive)}
          >
            Contact
          </Link>

          {showUtilities && (
            <div className="ml-1 flex items-center gap-4 border-l border-[#C4C5CB]/20 pl-5">
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search pieces"
                className="text-[#FFFFFF]/85 transition-colors hover:text-[#FFFFFF] active:scale-95"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20L16.2 16.2" />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                aria-label="Open cart"
                className="relative text-[#FFFFFF]/85 transition-colors hover:text-[#FFFFFF] active:scale-95"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="20" r="1.4" />
                  <circle cx="18" cy="20" r="1.4" />
                  <path d="M2 3H5L7.6 15.2H19.4L21.5 7H6.2" />
                </svg>
                {cart.length > 0 && (
                  <span className="absolute -top-1.5 -right-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#D4C08B] text-[8px] font-medium text-[#070707]">
                    {cart.length}
                  </span>
                )}
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
