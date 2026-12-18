import React from "react";
import { HomeHero } from "@/components/HomeHero";
import { Header } from "@/components/Header";
import { CurvedBanner } from "@/components/CurvedBanner";
import { Footer } from "@/components/Footer";
import { HomeCollectionsCarousel } from "@/components/HomeCollectionsCarousel";
import { HomeNewPiecesCarousel } from "@/components/HomeNewPiecesCarousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#FFFFFF]">
      <Header />

      <main>
        <HomeHero />

        {/* 2. Client Option 1 Home Page Banner */}
        <section className="relative w-full overflow-hidden border-y border-[#C4C5CB]/15 bg-[#070707]">
          <img
            src="/images/banner-home-option-1.png"
            alt="A Treasured Past, Reborn — Kadambari antique heirloom necklaces"
            className="mx-auto block h-auto max-h-[420px] w-full object-cover object-center"
          />
        </section>

        {/* 3. Brand Statement with Marble Eyes Inset */}
        <section className="mx-auto max-w-[920px] px-6 py-16 text-center md:py-24">
          <div className="mx-auto mb-2 h-8 w-20 overflow-hidden md:h-10 md:w-24">
            <img
              src="/images/inset-statue-eyes.jpg"
              alt="Classical marble statue eyes"
              className="vignette-mask h-full w-full object-cover"
            />
          </div>
          <p className="text-[14px] font-light leading-[1.7] tracking-[0.06em] text-[#FFFFFF] uppercase sm:text-[17px] md:text-[21px]">
            <span className="font-script mr-1.5 text-[30px] leading-none normal-case text-[#D4C08B] sm:text-[36px] md:text-[42px]">
              The
            </span>
            ART OF <span className="text-[#D4C08B]">HEIRLOOM ADORNMENT</span>, CURATED ACROSS{" "}
            <span className="text-[#D4C08B]">30 ONE-OF-A-KIND PIECES</span>, IS ONE OF THE MOST ENDURING FORMS OF
            <span className="font-script ml-1.5 text-[30px] leading-none normal-case text-[#D4C08B] sm:text-[36px] md:text-[42px]">
              craft.
            </span>
          </p>
        </section>

        {/* 4. Collections of the Archive Carousel */}
        <HomeCollectionsCarousel />

        {/* 5. Curved Colonnade Banner */}
        <CurvedBanner
          imageSrc="/images/banner-colonnade.jpg"
          imageAlt="Classical marble colonnade with draped antique gold chains"
        />

        {/* 6. New Pieces in the Gallery Carousel */}
        <HomeNewPiecesCarousel />

        {/* 7. Bottom Home Page Banner */}
        <CurvedBanner
          imageSrc="/images/banner-home-bottom.png"
          imageAlt="Kadambari — Antique and vintage jewels, embracing the past and rooted in the present"
          heightClassName="h-[260px] sm:h-[340px] md:h-[420px]"
        />
      </main>

      <Footer />
    </div>
  );
}
