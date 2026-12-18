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
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-b border-[#C4C5CB]/30 pb-4 md:gap-x-8"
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
                      ? "border-b border-[#D4C08B] text-[#D4C08B]"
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
                  className="group block w-full max-w-[210px] overflow-hidden border border-[#C4C5CB]/25 md:max-w-none bg-[#111111]"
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

                <h2 className="font-heading mt-4 text-[12px] font-normal tracking-[0.14em] text-[#FFFFFF] uppercase">
                  <Link
                    href={`/products/${product.slug}`}
                    className="transition-colors duration-200 hover:text-[#D4C08B]"
                  >
                    {(() => {
                      const parts = product.title.split(" ");
                      if (parts.length <= 1) {
                        return <span className="text-[#D4C08B]">{product.title}</span>;
                      }
                      return (
                        <>
                          <span className="text-[#D4C08B]">{parts[0]}</span>{" "}
                          {parts.slice(1).join(" ")}
                        </>
                      );
                    })()}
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
                  className="mt-3 inline-block rounded-full border border-[#D4C08B]/70 px-4 py-1 text-[8px] tracking-[0.16em] text-[#D4C08B] uppercase transition-[border-color,background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#D4C08B] hover:bg-[#D4C08B] hover:text-[#070707] active:scale-[0.98]"
                >
                  VIEW PIECE
                </Link>
              </article>
            ))}
          </div>
        </section>

        {meta.isArchive ? (
          <section className="relative w-full overflow-hidden bg-[#070707] py-4 md:py-8">
            <img
              src="/images/banner-archive-page.png"
              alt="A Treasured Past, Reborn — Kadambari antique archive pieces"
              className="mx-auto block h-auto w-full max-w-[1488px] object-contain [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]"
            />
          </section>
        ) : (
          <CurvedBanner
            imageSrc="/images/banner-collection-closing.jpg"
            imageAlt="Preservation of imperishable beauty"
            heightClassName="h-[250px] sm:h-[300px] md:h-[350px]"
          >
            <div className="max-w-[540px] space-y-1 text-center">
              <p className="text-[12px] font-light tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-[15px] md:text-[17px]">
                THE PRESERVATION OF{" "}
                <span className="text-[#D4C08B]">IMPERISHABLE BEAUTY</span>
              </p>
              <p className="text-[11px] font-light tracking-[0.14em] text-[#C4C5CB] uppercase sm:text-[13px] md:text-[15px]">
                AN ARCHIVE OF ANTIQUE TREASURES
              </p>
            </div>
          </CurvedBanner>
        )}
      </main>

      <Footer />
    </div>
  );
}
