"use client";

import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { CurvedBanner } from "@/components/CurvedBanner";
import { Footer } from "@/components/Footer";
import { EditorialHero } from "./EditorialHero";
import { PieceImageTransition } from "./PieceImageTransition";
import { COLLECTIONS, CollectionMeta } from "@/data/collections";
import { Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";

interface CollectionPageViewProps {
  activeSlug: string;
  meta: {
    scriptTitle: string;
    capsTitle: string;
    description: string;
    heroImage: string;
    isArchive?: boolean;
  };
  products: Product[];
}

export function CollectionPageView({
  activeSlug,
  meta,
  products,
}: CollectionPageViewProps) {
  const { formatPrice } = useStore();

  const tabs = [
    { slug: "all", label: "ALL COLLECTIONS", href: "/collections" },
    ...COLLECTIONS.map((c: CollectionMeta) => ({
      slug: c.slug,
      label: c.tabLabel,
      href: `/collections/${c.slug}`,
    })),
  ];

  const badgeText =
    activeSlug === "all"
      ? undefined
      : meta.isArchive
        ? `${products.length} ARCHIVED PIECES`
        : `${products.length} ONE-OF-A-KIND PIECES`;

  return (
    <div className="min-h-screen bg-[#070707] text-[#FFFFFF]">
      <Header />

      <main>
        <EditorialHero
          script={meta.scriptTitle}
          title={meta.capsTitle}
          image={meta.heroImage}
          badge={badgeText}
          description={meta.description}
          variant={meta.isArchive ? "archive" : "collection"}
        />

        {/* Filter Tab Bar */}
        <section className="mx-auto max-w-[1160px] px-5 pt-4 pb-10 md:px-10 md:pb-12">
          <nav
            aria-label="Collection filters"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-b border-[#C4C5CB]/20 pb-4 md:gap-x-8"
          >
            {tabs.map((tab) => {
              const isActive = tab.slug === activeSlug;
              return (
                <Link
                  key={tab.slug}
                  aria-current={isActive ? "page" : undefined}
                  href={tab.href}
                  className={`gallery-filter pb-1.5 text-[9px] tracking-[0.14em] uppercase transition-colors duration-200 md:text-[10px] ${
                    isActive
                      ? "border-b border-[#FFFFFF] text-[#FFFFFF]"
                      : "text-[#C4C5CB] hover:text-[#FFFFFF]"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </section>

        {/* 3-Column Product Grid */}
        <section data-reveal-group className="mx-auto max-w-[1160px] px-5 pb-16 md:px-10 md:pb-24">
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3">
            {products.map((product) => (
              <article
                data-scroll-reveal
                key={product.slug}
                className="flex flex-col items-center text-center"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="group block w-full max-w-[210px] overflow-hidden md:max-w-none bg-[#111111]"
                >
                  <PieceImageTransition slug={product.slug}>
                    <img
                      src={product.image}
                      alt={product.title}
                      loading="lazy"
                      className="collection-piece-image aspect-[4/5] w-full object-cover"
                    />
                  </PieceImageTransition>
                </Link>

                <h2 className="mt-4 text-[11px] font-normal tracking-[0.14em] text-[#FFFFFF] uppercase">
                  <Link
                    href={`/products/${product.slug}`}
                    className="transition-colors duration-200 hover:text-[#D4C08B]"
                  >
                    {product.title}
                  </Link>
                </h2>

                <p className="mt-1 text-[10px] text-[#C4C5CB]">
                  {product.subtitle}
                </p>

                <p className="mt-1.5 text-[10px] tracking-[0.06em] text-[#D4C08B]">
                  {product.sold ? "SOLD" : formatPrice(product.priceUsd)}
                </p>

                <Link
                  href={`/products/${product.slug}`}
                  className="mt-3 inline-block rounded-full border border-[#FFFFFF]/35 px-4 py-1 text-[8px] tracking-[0.16em] text-[#FFFFFF]/90 uppercase transition-[border-color,background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#070707] active:scale-[0.98]"
                >
                  VIEW PIECE
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Curved Closing Banner */}
        <CurvedBanner
          imageSrc={meta.isArchive ? "/images/banner-colonnade.jpg" : "/images/banner-collection-closing.jpg"}
          imageAlt="Preservation of imperishable beauty"
          heightClassName="h-[250px] sm:h-[300px] md:h-[350px]"
        >
          <div className="max-w-[540px] space-y-1 text-center">
            <p className="text-[12px] font-light tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-[15px] md:text-[17px]">
              THE PRESERVATION OF IMPERISHABLE BEAUTY
            </p>
            <p className="text-[11px] font-light tracking-[0.14em] text-[#FFFFFF]/85 uppercase sm:text-[13px] md:text-[15px]">
              AN ARCHIVE OF ANTIQUE TREASURES
            </p>
          </div>
        </CurvedBanner>
      </main>

      <Footer />
    </div>
  );
}
