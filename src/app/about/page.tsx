import React from "react";
import Link from "next/link";
import { EditorialHero } from "@/components/EditorialHero";
import { Header } from "@/components/Header";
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
          className="mx-auto max-w-[1120px] space-y-10 px-5 py-12 md:space-y-14 md:px-10 md:py-20"
        >
          <article
            data-scroll-reveal
            className="grid grid-cols-1 items-center border border-[#C4C5CB]/30 bg-[#0c0c0c] md:grid-cols-12"
          >
            <div className="space-y-4 p-7 text-left md:col-span-7 md:p-10 lg:p-12">
              <span className="text-[11px] tracking-[0.16em] text-[#D4C08B] uppercase">
                01 · Designer
              </span>
              <h2 className="font-heading text-2xl font-normal tracking-[0.04em] text-[#FFFFFF] md:text-3xl">
                About the designer
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#C4C5CB]">
                Making Jewellery is a gift that came to me at a difficult time
                in my life. When I work with these beautiful old pieces of
                jewellery and natural gemstones, the peace it brings me is
                something I value greatly and I am constantly thankful for the
                joy it brings me. Peace and joy must be shared if it is to be of
                any real value. The way I have chosen to share is by making a
                few chosen charities that support women and young people.
              </p>
              <p className="text-[15px] leading-[1.8] text-[#C4C5CB]">
                Profits from the sale of Jewellery at my events are donated to
                the charity that the event supports. Part proceeds from all
                sales are donated to one of the many charities that Kadambari
                Jewels supports.
              </p>
            </div>
            <div className="h-full border-t border-[#C4C5CB]/25 md:col-span-5 md:border-t-0 md:border-l">
              <img
                src="/images/about-designer.jpg"
                alt="Portrait of the Kadambari Jewels designer"
                loading="lazy"
                className="aspect-[4/3] h-full w-full object-cover object-top md:aspect-auto md:min-h-[380px]"
              />
            </div>
          </article>

          <article
            data-scroll-reveal
            className="grid grid-cols-1 items-center border border-[#C4C5CB]/30 bg-[#0c0c0c] md:grid-cols-12"
          >
            <div className="order-2 h-full border-t border-[#C4C5CB]/25 md:order-1 md:col-span-5 md:border-t-0 md:border-r">
              <img
                src="/images/about-kadambari.jpg"
                alt="Kadambari Jewels curated vintage and antique necklaces on display"
                loading="lazy"
                className="aspect-[4/5] h-full w-full object-cover object-top md:aspect-auto md:min-h-[420px]"
              />
            </div>
            <div className="order-1 space-y-4 p-7 text-left md:order-2 md:col-span-7 md:p-10 lg:p-12">
              <span className="text-[11px] tracking-[0.16em] text-[#D4C08B] uppercase">
                02 · Heritage
              </span>
              <h2 className="font-heading text-2xl font-normal tracking-[0.04em] text-[#FFFFFF] md:text-3xl">
                About Kadambari
              </h2>
              <p className="text-[15px] leading-[1.8] text-[#C4C5CB]">
                For thousands of years, women have used jewellery as an integral
                part of their dress. Kadambari jewels brings you a pallette of
                beautiful jewellery inspired by ancient Indian, Central and
                Southeast Asian cultures, at affordable prices. I use only
                natural materials in the form of precious and semi-precious
                gemstone beads and metals to design and craft each piece, each
                piece is unique, no two pieces are ever the same and cannot be
                recreated in the identical style.
              </p>
              <p className="text-[15px] leading-[1.8] text-[#C4C5CB]">
                The regions of Central Asia, The middle East, North Africa,
                South and South East Asia have old civilisations rich in history
                and culture, and a lot of this is reflected in their jewellery,
                textiles, ornaments and objet d&apos;art. Kadambari attempts to
                bring an awareness of these cultures through jewellery sourced
                from and inspired by these ancient lands and their lore.
              </p>
            </div>
          </article>

          <article
            data-scroll-reveal
            className="grid grid-cols-1 items-center border border-[#C4C5CB]/30 bg-[#0c0c0c] md:grid-cols-12"
          >
            <div className="space-y-6 p-7 text-left md:col-span-7 md:p-10 lg:p-12">
              <span className="text-[11px] tracking-[0.16em] text-[#D4C08B] uppercase">
                03 · Philanthropy
              </span>
              <h2 className="font-heading text-xl font-normal tracking-[0.04em] text-[#D4C08B] md:text-2xl">
                Sales of Kadambari jewellery support charities in Sri Lanka and
                India
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-medium tracking-[0.16em] text-[#FFFFFF] uppercase">
                    Sri Lanka
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-[15px] text-[#C4C5CB]">
                    <li>Sunera Foundation</li>
                    <li>Deaf and Blind Aid Lanka</li>
                    <li>Wheelchairs to go</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xs font-medium tracking-[0.16em] text-[#FFFFFF] uppercase">
                    India
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-[15px] text-[#C4C5CB]">
                    <li>I-india</li>
                    <li>Protsahan</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="h-full border-t border-[#C4C5CB]/25 md:col-span-5 md:border-t-0 md:border-l">
              <img
                src="/images/about-charities.jpg"
                alt="Guests admiring Kadambari Jewels pieces at a charity trunk show"
                loading="lazy"
                className="aspect-[4/5] h-full w-full object-cover object-top md:aspect-auto md:min-h-[380px]"
              />
            </div>
          </article>

          <div className="flex flex-wrap justify-center gap-4 pt-2">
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

        <section className="relative w-full overflow-hidden bg-[#070707] py-4 md:py-8">
          <img
            src="/images/banner-archive-page.png"
            alt="A Treasured Past, Reborn — Kadambari antique archive pieces"
            className="mx-auto block h-auto w-full max-w-[1488px] object-contain [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]"
          />
        </section>
      </main>

      <Footer />
    </div>
  );
}
