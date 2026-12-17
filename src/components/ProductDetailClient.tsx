"use client";

import React from "react";
import Link from "next/link";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { ProductGallery } from "@/components/ProductGallery";

interface ProductDetailClientProps {
  product: Product;
  collectionName: string;
}

export function ProductDetailClient({
  product,
  collectionName,
}: ProductDetailClientProps) {
  const { addToCart, formatPrice } = useStore();

  const title = product.scriptTitle && product.title.toLowerCase().startsWith(product.scriptTitle.toLowerCase())
    ? product.title.slice(product.scriptTitle.length).trim()
    : product.title;
  const fullDisplayTitle = [product.scriptTitle, title].filter(Boolean).join(" ");
  const whatsappText = encodeURIComponent("Hello Kadambari, I would like to inquire about " + fullDisplayTitle + ".");
  const whatsappHref = "https://wa.me/8004098697?text=" + whatsappText;

  return (
    <section className="mx-auto max-w-[1440px] px-5 pt-6 pb-14 md:px-8 md:pt-8 md:pb-20">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 hidden items-center gap-2 text-[9px] tracking-[0.14em] text-[#A8A29A] uppercase md:flex"
      >
        <Link
          href="/collections"
          className="transition-colors hover:text-[#F2EFE9]"
        >
          COLLECTIONS
        </Link>
        <span>/</span>
        <Link
          href={`/collections/${product.collection}`}
          className="transition-colors hover:text-[#F2EFE9]"
        >
          {collectionName}
        </Link>
        <span>/</span>
        <span className="text-[#F2EFE9]">{fullDisplayTitle}</span>
      </nav>

      {/* 2-Column Product Hero */}
      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-8">
        {/* Left: Product Gallery */}
        <div className="md:col-span-6">
          <ProductGallery
            slug={product.slug}
            title={fullDisplayTitle}
            images={product.gallery}
            closeCrop={product.slug === "athenas-medallion-necklace"}
          />
        </div>

        {/* Right: Metadata, CTAs, Policies, Specifications */}
        <div className="md:col-span-6">
          <span className="inline-block rounded-full border border-[#F2EFE9]/35 px-3.5 py-1 text-[8px] tracking-[0.16em] text-[#F2EFE9]/90 uppercase">
            {product.sold ? "SOLD · ARCHIVE PIECE" : "ONE OF A KIND"}
          </span>

          <h1 className="hero-type-in mt-3.5">
            {product.scriptTitle && (
              <span className="font-script block text-[44px] leading-[0.9] text-[#C96B52] md:text-[clamp(54px,6vw,86px)]">
                {product.scriptTitle}
              </span>
            )}
            <span className="mt-1 block max-w-[18ch] text-[clamp(27px,7.6vw,34px)] font-light leading-[1.04] tracking-[0.04em] text-[#F2EFE9] uppercase md:text-[clamp(36px,5.1vw,84px)]">
              {title}
            </span>
          </h1>

          <p className="mt-4 text-[14px] tracking-[0.04em] text-[#F2EFE9]">
            {product.sold ? "SOLD" : formatPrice(product.priceUsd, true)}
          </p>
          <p className="mt-0.5 text-[10px] text-[#A8A29A]">{product.era}</p>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            {product.sold ? (
              <span className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-2.5 text-[9px] tracking-[0.18em] text-[#A8A29A] uppercase">
                ARCHIVED · NO LONGER AVAILABLE
              </span>
            ) : (
              <button
                type="button"
                onClick={() => addToCart(product)}
                className="inline-flex flex-1 items-center justify-center rounded-full bg-[#F0ECE4] px-6 py-2.5 text-[9px] font-medium tracking-[0.18em] text-[#0D0C0B] uppercase transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-90 active:scale-[0.98]"
              >
                ADD TO CART
              </button>
            )}

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center rounded-full border border-[#F2EFE9]/40 px-6 py-2.5 text-[9px] tracking-[0.18em] text-[#F2EFE9] uppercase transition-[border-color,background-color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#F2EFE9] hover:bg-[#F2EFE9]/10 active:scale-[0.98]"
            >
              INQUIRE ON WHATSAPP
            </a>
          </div>

          {/* 3 Policy Rows */}
          <ul className="mt-6 space-y-2.5 text-[10px] text-[#A8A29A]">
            <li className="flex items-center gap-2.5">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <rect x="1" y="4" width="14" height="12" rx="1" />
                <path d="M15 8H19L22 11.5V16H15V8Z" />
                <circle cx="6" cy="18" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
              <Link
                href="/shipping-returns"
                className="transition-colors hover:text-[#F2EFE9]"
              >
                Shipping &amp; Insured Delivery
              </Link>
            </li>
            <li className="flex items-center gap-2.5">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <path d="M12 2L4 5.5V11.5C4 16.5 7.4 21 12 22.5C16.6 21 20 16.5 20 11.5V5.5L12 2Z" />
                <path d="M9 12L11 14L15.5 9.5" />
              </svg>
              <Link
                href="/shipping-returns"
                className="transition-colors hover:text-[#F2EFE9]"
              >
                Returns &amp; Escrow Policy
              </Link>
            </li>
            <li className="flex items-center gap-2.5">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden="true"
              >
                <circle cx="12" cy="9" r="5" />
                <path d="M9 13.5L7.5 21L12 18.5L16.5 21L15 13.5" />
              </svg>
              <Link
                href="/about"
                className="transition-colors hover:text-[#F2EFE9]"
              >
                Certificate of Authenticity
              </Link>
            </li>
          </ul>

          {/* Specifications Table (Metafields) */}
          <div className="mt-8 border border-white/15 text-[10px]">
            <div className="grid grid-cols-1 divide-y divide-white/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="p-3.5">
                <span className="block text-[9px] text-[#A8A29A]">Origin</span>
                <span className="mt-1 block text-[#F2EFE9]">
                  {product.specs.origin}
                </span>
              </div>
              <div className="p-3.5">
                <span className="block text-[9px] text-[#A8A29A]">
                  Materials
                </span>
                <span className="mt-1 block text-[#F2EFE9]">
                  {product.specs.materials}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-white/15 border-t border-white/15 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
              <div className="p-3.5">
                <span className="block text-[9px] text-[#A8A29A]">
                  Dimensions
                </span>
                <span className="mt-1 block text-[#F2EFE9]">
                  {product.specs.dimensions}
                </span>
              </div>
              <div className="p-3.5">
                <span className="block text-[9px] text-[#A8A29A]">Weight</span>
                <span className="mt-1 block text-[#F2EFE9]">
                  {product.specs.weight}
                </span>
              </div>
            </div>

            <div className="border-t border-white/15 p-3.5">
              <span className="block text-[9px] text-[#A8A29A]">Condition</span>
              <span className="mt-1 block text-[#F2EFE9]">
                {product.specs.condition}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
