"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Product } from "@/data/products";

interface RelatedPiecesCarouselProps {
  pieces: Product[];
  collectionSlug: string;
}

export function RelatedPiecesCarousel({
  pieces,
  collectionSlug,
}: RelatedPiecesCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = pieces.length;

  useEffect(() => {
    if (total < 2 || paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    const timer = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % total);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [total, paused]);

  if (total === 0) return null;

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const farLeft = pieces[(activeIndex - 2 + total) % total];
  const nearLeft = pieces[(activeIndex - 1 + total) % total];
  const center = pieces[activeIndex];
  const nearRight = pieces[(activeIndex + 1) % total];
  const farRight = pieces[(activeIndex + 2) % total];

  return (
    <section
      className="mx-auto max-w-[1440px] px-5 py-14 text-center md:px-10 md:py-20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <h2 className="flex items-baseline justify-center gap-2">
        <span className="font-script text-[38px] leading-none text-[#D4C08B] md:text-[48px]">
          Related
        </span>
        <span className="text-[20px] font-light tracking-[0.06em] text-[#FFFFFF] uppercase md:text-[26px]">
          PIECES
        </span>
      </h2>

      {/* 5-Card Perspective Strip */}
      <div className="mt-10 flex items-center justify-center gap-3 sm:gap-5 md:gap-8">
        <button
          type="button" disabled={total < 2}
          onClick={() => setActiveIndex((activeIndex - 2 + total) % total)}
          aria-label={`Select ${farLeft.title}`}
          className="hidden w-[84px] opacity-40 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-80 active:scale-95 lg:block"
        >
          <img
            src={farLeft.image}
            alt={farLeft.title}
            className="aspect-square w-full bg-[#111111] object-cover"
          />
        </button>

        <button
          type="button" disabled={total < 2}
          onClick={prev}
          aria-label={`Select ${nearLeft.title}`}
          className="w-[64px] opacity-55 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-90 active:scale-95 sm:w-[100px] md:w-[130px]"
        >
          <img
            src={nearLeft.image}
            alt={nearLeft.title}
            className="aspect-square w-full bg-[#111111] object-cover"
          />
        </button>

        <Link
          href={`/products/${center.slug}`}
          className="group block w-[190px] overflow-hidden bg-[#111111] sm:w-[220px] md:w-[260px]"
        >
          <img
            key={center.slug}
            src={center.image}
            alt={center.title}
            className="animate-image-fade aspect-[4/5] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
          />
        </Link>

        <button
          type="button" disabled={total < 2}
          onClick={next}
          aria-label={`Select ${nearRight.title}`}
          className="w-[64px] opacity-55 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-90 active:scale-95 sm:w-[100px] md:w-[130px]"
        >
          <img
            src={nearRight.image}
            alt={nearRight.title}
            className="aspect-square w-full bg-[#111111] object-cover"
          />
        </button>

        <button
          type="button" disabled={total < 2}
          onClick={() => setActiveIndex((activeIndex + 2) % total)}
          aria-label={`Select ${farRight.title}`}
          className="hidden w-[84px] opacity-40 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:opacity-80 active:scale-95 lg:block"
        >
          <img
            src={farRight.image}
            alt={farRight.title}
            className="aspect-square w-full bg-[#111111] object-cover"
          />
        </button>
      </div>

      {/* Pagination */}
      <div className="mt-6 flex items-center justify-center gap-6 text-[10px] tracking-[0.18em] text-[#C4C5CB]">
        <button
          type="button" disabled={total < 2}
          onClick={prev}
          aria-label="Previous related piece"
          className="grid min-h-11 min-w-11 place-items-center transition-[color,transform] duration-150 hover:text-[#FFFFFF] active:scale-95"
        >
          ‹
        </button>
        <span aria-live="polite">
          {activeIndex + 1} / {total}
        </span>
        <button
          type="button" disabled={total < 2}
          onClick={next}
          aria-label="Next related piece"
          className="grid min-h-11 min-w-11 place-items-center transition-[color,transform] duration-150 hover:text-[#FFFFFF] active:scale-95"
        >
          ›
        </button>
      </div>

      <Link
        href={`/collections/${collectionSlug}`}
        className="mt-6 inline-block rounded-full border border-[#D4C08B]/70 px-6 py-1.5 text-[9px] tracking-[0.16em] text-[#D4C08B] uppercase transition-[border-color,background-color,color,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#D4C08B] hover:bg-[#D4C08B] hover:text-[#070707] active:scale-[0.98]"
      >
        VIEW COLLECTION
      </Link>
    </section>
  );
}
