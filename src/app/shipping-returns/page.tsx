import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function ShippingReturnsPage() {
  return (
    <div className="min-h-screen bg-[#070707] text-[#FFFFFF]">
      <Header />

      <main className="mx-auto max-w-[900px] px-5 pt-14 pb-20 md:px-10 md:pt-20 md:pb-24">
        <div data-scroll-reveal className="text-center">
          <h1 className="flex flex-col items-center leading-none">
            <span className="font-script text-[52px] text-[#D4C08B] md:text-[66px]">
              Shipping &amp;
            </span>
            <span className="-mt-1 text-[28px] font-light tracking-[0.06em] text-[#FFFFFF] uppercase md:text-[40px]">
              RETURNS POLICY
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-[540px] text-[13px] leading-relaxed text-[#C4C5CB]">
            Delivery options for Singapore and international collectors, along
            with our 30-day return policy.
          </p>
        </div>

        <div className="mt-12 divide-y divide-[#C4C5CB]/35 border border-[#C4C5CB]/35">
          <div data-scroll-reveal className="space-y-2.5 p-6 md:p-8">
            <h2 className="text-sm font-medium tracking-[0.14em] text-[#D4C08B] uppercase">
              Shipping Policy
            </h2>
            <p className="text-[14px] leading-[1.8] text-[#C4C5CB]">
              Locally made purchases in Singapore may be collected upon
              appointment — or mailed at a cost of S$10.
            </p>
            <p className="text-[14px] leading-[1.8] text-[#C4C5CB]">
              International orders will be mailed by registered post at a flat
              fee of S$15 Singapore dollars — or couriered by DHL on request at
              cost of courier. Please contact us if you wish to avail of this
              service.
            </p>
          </div>

          <div data-scroll-reveal className="space-y-2.5 p-6 md:p-8">
            <h2 className="text-sm font-medium tracking-[0.14em] text-[#D4C08B] uppercase">
              30-Day Return Policy
            </h2>
            <p className="text-[14px] leading-[1.8] text-[#C4C5CB]">
              We have a 30-day return policy, which means you have 30 days after
              receiving your item to request a return. To be eligible for a
              return, your item must be in the same condition that you received
              it, unworn or unused, with tags, and in its original packaging,
              along with the receipt or proof of purchase.
            </p>
            <p className="text-[14px] leading-[1.8] text-[#C4C5CB]">
              To start a return or ask any return question, contact us at{" "}
              <a
                href="mailto:rashantha.devanesan@gmail.com"
                className="text-[#FFFFFF] underline underline-offset-4 hover:text-[#D4C08B]"
              >
                rashantha.devanesan@gmail.com
              </a>
              . Items sent back without first requesting a return will not be
              accepted. Sale items, gift cards, and custom orders cannot be
              returned.
            </p>
          </div>

          <div data-scroll-reveal className="space-y-2.5 p-6 md:p-8">
            <h2 className="text-sm font-medium tracking-[0.14em] text-[#D4C08B] uppercase">
              Damages, Exchanges &amp; Refunds
            </h2>
            <p className="text-[14px] leading-[1.8] text-[#C4C5CB]">
              Please inspect your order upon reception and contact us
              immediately if an item is defective, damaged, or incorrect. Once a
              return is received and inspected, approved refunds are issued
              automatically to your original payment method.
            </p>
          </div>
        </div>

        <div data-scroll-reveal className="mt-10 text-center">
          <Link
            href="/collections"
            className="inline-block rounded-full border border-[#D4C08B]/70 px-7 py-2.5 text-[11px] tracking-[0.18em] text-[#D4C08B] uppercase transition-colors hover:border-[#D4C08B] hover:bg-[#D4C08B] hover:text-[#070707]"
          >
            Return to Collections
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
