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
          script="About"
          title="Us"
          image="/images/hero-about-atelier.jpg"
          variant="about"
          description="Antique and vintage jewels — embracing the past and rooted in the present."
        />

        <section
          aria-label="About the designer and Kadambari"
          className="mx-auto max-w-[1040px] px-5 py-12 md:px-10 md:py-20"
        >
          <div className="grid grid-cols-1 gap-8 border border-[#C4C5CB]/35 text-left md:grid-cols-2 md:gap-0 md:divide-x md:divide-[#C4C5CB]/35">
            <div data-scroll-reveal className="space-y-4 p-7 md:p-10">
              <span className="text-[11px] tracking-[0.16em] text-[#D4C08B] uppercase">
                01 · Designer
              </span>
              <h2 className="font-heading text-xl font-normal tracking-[0.04em] text-[#FFFFFF] md:text-2xl">
                About the designer
              </h2>
              <p className="text-[14px] leading-[1.8] text-[#C4C5CB]">
                Making Jewellery is a gift that came to me at a difficult time
                in my life. When I work with these beautiful old pieces of
                jewellery and natural gemstones, the peace it brings me is
                something I value greatly and I am constantly thankful for the
                joy it brings me. Peace and joy must be shared if it is to be of
                any real value. The way I have chosen to share is by making a
                few chosen charities that support women and young people.
              </p>
              <p className="text-[14px] leading-[1.8] text-[#C4C5CB]">
                Profits from the sale of Jewellery at my events are donated to
                the charity that the event supports. Part proceeds from all
                sales are donated to one of the many charities that Kadambari
                Jewels supports.
              </p>
            </div>

            <div
              data-scroll-reveal
              className="space-y-4 border-t border-[#C4C5CB]/35 p-7 md:border-t-0 md:p-10"
            >
              <span className="text-[11px] tracking-[0.16em] text-[#D4C08B] uppercase">
                02 · Heritage
              </span>
              <h2 className="font-heading text-xl font-normal tracking-[0.04em] text-[#FFFFFF] md:text-2xl">
                About Kadambari
              </h2>
              <p className="text-[14px] leading-[1.8] text-[#C4C5CB]">
                For thousands of years, women have used jewellery as an integral
                part of their dress. Kadambari jewels brings you a pallette of
                beautiful jewellery inspired by ancient Indian, Central and
                Southeast Asian cultures, at affordable prices. I use only
                natural materials in the form of precious and semi-precious
                gemstone beads and metals to design and craft each piece, each
                piece is unique, no two pieces are ever the same and cannot be
                recreated in the identical style.
              </p>
              <p className="text-[14px] leading-[1.8] text-[#C4C5CB]">
                The regions of Central Asia, The middle East, North Africa,
                South and South East Asia have old civilisations rich in history
                and culture, and a lot of this is reflected in their jewellery,
                textiles, ornaments and objet d&apos;art. Kadambari attempts to
                bring an awareness of these cultures through jewellery sourced
                from and inspired by these ancient lands and their lore.
              </p>
            </div>
          </div>

          <div
            data-scroll-reveal
            className="mt-8 border border-[#C4C5CB]/35 p-7 text-left md:p-10"
          >
            <h2 className="font-heading text-lg font-normal tracking-[0.04em] text-[#D4C08B] md:text-xl">
              Sales of Kadambari jewellery support charities in Sri Lanka and
              India
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-medium tracking-[0.16em] text-[#FFFFFF] uppercase">
                  Sri Lanka
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-[14px] text-[#C4C5CB]">
                  <li>Sunera Foundation</li>
                  <li>Deaf and Blind Aid Lanka</li>
                  <li>Wheelchairs to go</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-medium tracking-[0.16em] text-[#FFFFFF] uppercase">
                  India
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-[14px] text-[#C4C5CB]">
                  <li>I-india</li>
                  <li>Protsahan</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/collections"
              className="rounded-full bg-[#D4C08B] px-7 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#070707] uppercase transition-opacity hover:opacity-90"
            >
              Explore Collections
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-[#D4C08B]/70 px-7 py-2.5 text-[11px] tracking-[0.18em] text-[#D4C08B] uppercase transition-colors hover:border-[#D4C08B] hover:bg-[#D4C08B] hover:text-[#070707]"
            >
              Contact Us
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
