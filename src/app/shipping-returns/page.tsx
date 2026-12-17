import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function ShippingReturnsPage() {
  return (
    <div className="min-h-screen bg-[#0D0C0B] text-[#F2EFE9]">
      <Header />

      <main className="mx-auto max-w-[900px] px-5 pt-14 pb-20 md:px-10 md:pt-20 md:pb-24">
        <div data-scroll-reveal className="text-center">
          <h1 className="flex flex-col items-center leading-none">
            <span className="font-script text-[52px] text-[#C96B52] md:text-[66px]">
              Shipping &amp;
            </span>
            <span className="-mt-1 text-[28px] font-light tracking-[0.06em] text-[#F2EFE9] uppercase md:text-[40px]">
              ESCROW POLICY
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[540px] text-[12px] leading-relaxed text-[#9B968F]">
            Every acquisition from Kadambari Jewels is dispatched via armored or
            fully insured international courier with end-to-end escrow
            protection.
          </p>
        </div>

        <div className="mt-12 divide-y divide-white/15 border border-white/15">
          <div data-scroll-reveal className="p-6 md:p-8">
            <h2 className="text-xs font-medium tracking-[0.14em] uppercase">
              Shipping &amp; Insured Delivery
            </h2>
            <p className="mt-2.5 text-[12px] leading-[1.8] text-[#9B968F]">
              All pieces ship within 48 hours of cleared settlement via DHL
              Express Priority or Ferrari Group armored logistics, insured for
              100% of the acquisition value until signed delivery.
            </p>
          </div>

          <div data-scroll-reveal className="p-6 md:p-8">
            <h2 className="text-xs font-medium tracking-[0.14em] uppercase">
              Returns &amp; Escrow Policy
            </h2>
            <p className="mt-2.5 text-[12px] leading-[1.8] text-[#9B968F]">
              Collectors have 7 calendar days from delivery to inspect the piece
              in person. Funds are held in escrow during the inspection window.
              Returns are accepted in original, unaltered condition with intact
              security seals.
            </p>
          </div>

          <div data-scroll-reveal className="p-6 md:p-8">
            <h2 className="text-xs font-medium tracking-[0.14em] uppercase">
              Certificate of Authenticity
            </h2>
            <p className="mt-2.5 text-[12px] leading-[1.8] text-[#9B968F]">
              Each piece includes a signed dossier detailing metal purity,
              gemstone verification, dimensions, gram weight, and regional
              provenance.
            </p>
          </div>
        </div>

        <div data-scroll-reveal className="mt-10 text-center">
          <Link
            href="/collections"
            className="inline-block rounded-full border border-[#F2EFE9]/40 px-7 py-2.5 text-[9px] tracking-[0.18em] text-[#F2EFE9] uppercase transition-colors hover:border-[#F2EFE9]"
          >
            Return to Collections
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
