import React from "react";
import Link from "next/link";
import { EditorialHero } from "@/components/EditorialHero";
import { Header } from "@/components/Header";
import { CurvedBanner } from "@/components/CurvedBanner";
import { Footer } from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#FFFFFF]">
      <Header />

      <main>
        <EditorialHero
          script="The Designer’s"
          title="Story & Archive"
          image="/images/hero-about-atelier.jpg"
          variant="about"
          description="An intimate gallery for antique jewels, preserved with their original patina and provenance."
        />
        <section aria-label="Our curation" className="mx-auto max-w-[1040px] px-5 py-12 text-center md:px-10 md:py-20">
          <div className="grid grid-cols-1 gap-6 border border-[#C4C5CB]/25 text-left md:grid-cols-3 md:divide-x md:divide-[#C4C5CB]/25">
            <div className="p-6">
              <span className="text-[9px] tracking-[0.16em] text-[#D4C08B] uppercase">
                01 · Curation
              </span>
              <h2 className="mt-2 text-xs font-medium tracking-[0.12em] uppercase">
                Thirty Singular Works
              </h2>
              <p className="mt-2 text-[11px] leading-relaxed text-[#C4C5CB]">
                Rather than a mass catalogue, the gallery maintains up to thirty
                active museum-grade pieces at any time, ensuring each work is
                studied and presented individually.
              </p>
            </div>
            <div className="border-t border-[#C4C5CB]/25 p-6 md:border-t-0">
              <span className="text-[9px] tracking-[0.16em] text-[#D4C08B] uppercase">
                02 · Provenance
              </span>
              <h2 className="mt-2 text-xs font-medium tracking-[0.12em] uppercase">
                Unrestored Patina
              </h2>
              <p className="mt-2 text-[11px] leading-relaxed text-[#C4C5CB]">
                Every jewel is evaluated for 18K to 24K goldsmithing, natural
                uncut gemstones, and historical workshop hallmarks without
                modern over-polishing.
              </p>
            </div>
            <div className="border-t border-[#C4C5CB]/25 p-6 md:border-t-0">
              <span className="text-[9px] tracking-[0.16em] text-[#D4C08B] uppercase">
                03 · Continuity
              </span>
              <h2 className="mt-2 text-xs font-medium tracking-[0.12em] uppercase">
                The Sold Archive
              </h2>
              <p className="mt-2 text-[11px] leading-relaxed text-[#C4C5CB]">
                Once acquired, pieces transition permanently into our Sold
                Archive as a reference record for collectors, curators, and
                historians.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/collections"
              className="rounded-full bg-[#D4C08B] px-7 py-2.5 text-[9px] font-medium tracking-[0.18em] text-[#070707] uppercase transition-opacity hover:opacity-90"
            >
              Explore Collections
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-[#FFFFFF]/40 px-7 py-2.5 text-[9px] tracking-[0.18em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF]"
            >
              Private Viewing
            </Link>
          </div>
        </section>

        <CurvedBanner
          imageSrc="/images/banner-craftsmanship.jpg"
          imageAlt="Crafted by hand, preserved through centuries"
          heightClassName="h-[220px] sm:h-[280px] md:h-[320px]"
        >
          <div className="text-center">
            <p className="font-script text-[36px] leading-none text-[#D4C08B] md:text-[50px]">
              Crafted by hand,
            </p>
            <p className="mt-1 text-[18px] font-light text-[#FFFFFF] md:text-[26px]">
              preserved through <span className="font-serif-italic">centuries</span>
            </p>
          </div>
        </CurvedBanner>
      </main>

      <Footer />
    </div>
  );
}
