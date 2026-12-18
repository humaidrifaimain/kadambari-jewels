import React from "react";
import { HomeHero } from "@/components/HomeHero";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HomeCollectionsCarousel } from "@/components/HomeCollectionsCarousel";
import { HomeNewPiecesCarousel } from "@/components/HomeNewPiecesCarousel";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#FFFFFF]">
      <Header />

      <main>
        <HomeHero />

        <section className="relative w-full overflow-hidden bg-[#070707]">
          <img
            src="/images/banner-home-option-1.png"
            alt="Antique and Vintage Jewels — Embracing the past and rooted in the present"
            className="mx-auto block h-auto w-full max-w-[1440px] object-contain [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
          />
        </section>

        <HomeNewPiecesCarousel />

        <div className="mx-auto max-w-[1320px] px-5 md:px-10" aria-hidden="true">
          <div className="border-t border-[#C4C5CB]/20" />
        </div>

        <HomeCollectionsCarousel />

        <section className="relative w-full overflow-hidden bg-[#070707] py-4 md:py-8">
          <img
            src="/images/banner-home-bottom.png"
            alt="A stunning and rare selection of silver jewellery created to be timeless and elegant."
            className="mx-auto block h-auto w-full max-w-[1488px] object-contain [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]"
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}
