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

        {/* 2. Atmospheric Temple & Gold Banner */}
        <section className="relative h-[220px] w-full overflow-hidden border-y border-[#C4C5CB]/15 sm:h-[260px] md:h-[310px]">
          <img
            src="/images/banner-temple-gold.jpg"
            alt="Classical temple colonnade with antique gold necklaces"
            className="absolute inset-0 h-full w-full object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-[#070707]/45" />
          <div className="relative z-10 mx-auto flex h-full max-w-[1200px] items-center justify-end px-6 text-left md:px-12">
            <p className="max-w-[200px] text-[11px] md:max-w-[430px] font-light leading-[1.65] tracking-[0.12em] text-[#FFFFFF] uppercase sm:text-[14px] md:text-[16px]">
              PRESERVING THE <span className="text-[#D4C08B]">ETERNAL BEAUTY</span> OF ANTIQUITY THROUGH{" "}
              <span className="text-[#D4C08B]">ONE-OF-A-KIND</span> HEIRLOOM JEWELRY AND ADORNMENT.
            </p>
          </div>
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

        {/* 7. Curved Marble Hands Banner */}
        <CurvedBanner
          imageSrc="/images/banner-marble-hands.jpg"
          imageAlt="Classical marble hands adorned with antique gold cuffs and gemstone rings"
        />
      </main>

      <Footer />
    </div>
  );
}
