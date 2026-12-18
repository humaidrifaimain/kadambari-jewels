"use client";

import React, { useState } from "react";
import Link from "next/link";
import { conciergeDraft } from "@/lib/concierge";

const FOOTER_LINKS = [
  { label: "Central Asia", href: "/collections/central-asia" },
  { label: "South Asia", href: "/collections/south-asia" },
  { label: "East Asia", href: "/collections/east-asia" },
  {
    label: "Connoisseur's Collection",
    href: "/collections/connoisseurs-collection",
  },
  { label: "Sold Archive", href: "/collections/sold-archive" },
  { label: "Shipping & Returns", href: "/shipping-returns" },
  { label: "About", href: "/about" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    window.location.href = conciergeDraft("Private preview list", "Please add " + email.trim() + " to the private preview list.");
    setPrepared(true);
  };

  return (
    <footer className="w-full border-t border-[#C4C5CB]/20 bg-[#070707] py-12 md:py-16">
      <div className="footer-composition mx-auto grid max-w-[1440px] items-center gap-x-5 gap-y-9 px-6 md:gap-x-12 md:px-10">
        {/* Navigation links */}
        <div className="footer-directory">
          <ul className="space-y-1.5 text-[11px] leading-relaxed text-[#C4C5CB]">
            {FOOTER_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="transition-colors hover:text-[#FFFFFF]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <img
          src="/images/footer-bust.jpg"
          width={864}
          height={1152}
          loading="lazy"
          alt="Marble bust crowned with antique gold laurel leaves"
          className="footer-portrait"
        />

        <Link
          href="/"
          aria-label="Kadambari home"
          className="footer-wordmark inline-flex items-center opacity-85 transition-opacity hover:opacity-100"
        >
          <img
            src="/images/kadambari-logo.png"
            alt="Kadambari"
            width={689}
            height={302}
            loading="lazy"
            className="h-14 w-auto object-contain md:h-20"
          />
        </Link>

        {/* Right column: Contact us + Newsletter */}
        <div className="footer-contact flex flex-col items-start md:items-end md:text-right">
          <h2 className="font-script text-[34px] leading-none text-[#D4C08B] md:text-[40px]">
            Contact us
          </h2>
          <div className="mt-3 space-y-1 text-[10px] tracking-[0.04em] text-[#C4C5CB]">
            <p>
              <a
                href="mailto:inquiries@kadambari.com"
                className="transition-colors hover:text-[#FFFFFF]"
              >
                inquiries@kadambari.com
              </a>
            </p>
            <p>
              <a
                href="https://wa.me/8004098697"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#FFFFFF]"
              >
                +800 409 8697 or WhatsApp
              </a>
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-6 w-full max-w-[260px]"
            aria-label="Email newsletter sign-up"
          >
            <p className="mb-2 text-[9px] tracking-[0.14em] text-[#C4C5CB]/85 uppercase">
              Email newsletter sign-up
            </p>
            <div className="flex items-center border-b border-white/25 pb-1.5 transition-colors focus-within:border-[#FFFFFF]/70">
              <input
                type="email"
                aria-label="Email address"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (prepared) setPrepared(false);
                }}
                placeholder="Enter your email"
                className="w-full bg-transparent text-[11px] text-[#FFFFFF] placeholder-[#C4C5CB]/70 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="ml-2 text-xs text-[#FFFFFF]/80 transition-colors hover:text-[#D4C08B] active:scale-95"
              >
                →
              </button>
            </div>
            {prepared && (
              <p role="status" className="mt-2 text-[10px] text-[#D4C08B]">
                Send the draft from your email app to request an invitation.
              </p>
            )}
          </form>
        </div>
      </div>
    </footer>
  );
}
