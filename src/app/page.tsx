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

        {/* 2. Client Option 1 Home Page Banner (full-bleed, no side borders) */}
        <section className="relative w-full overflow-hidden bg-[#070707]">
          <img
            src="/images/banner-home-option-1.png"
            alt="A Treasured Past, Reborn — Kadambari antique heirloom necklaces"
            className="block h-auto w-full object-cover"
          />
        </section>

        {/* 3. Collections of the Archive Carousel */}
        <HomeCollectionsCarousel />

        {/* 4. Curved Colonnade Banner */}
        <CurvedBanner
          imageSrc="/images/banner-colonnade.jpg"
          imageAlt="Classical marble colonnade with draped antique gold chains"
        />

        {/* 5. New Pieces in the Gallery Carousel */}
        <HomeNewPiecesCarousel />

        {/* 6. Bottom Home Page Banner */}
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
