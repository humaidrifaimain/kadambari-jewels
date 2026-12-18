"use client";

import React, { useState } from "react";
import { Header } from "@/components/Header";
import { conciergeDraft } from "@/lib/concierge";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    window.location.href = conciergeDraft("Private inquiry", [name.trim(), email.trim(), "", message.trim()].join("\n"));
    setPrepared(true);
  };

  return (
    <div className="min-h-screen bg-[#070707] text-[#FFFFFF]">
      <Header />

      <main className="mx-auto max-w-[900px] px-5 pt-14 pb-20 md:px-10 md:pt-20 md:pb-24">
        <div data-scroll-reveal className="text-center">
          <h1 className="flex flex-col items-center leading-none">
            <span className="font-script text-[52px] text-[#D4C08B] md:text-[66px]">
              Private
            </span>
            <span className="-mt-1 text-[28px] font-light tracking-[0.06em] text-[#FFFFFF] uppercase md:text-[40px]">
              CONCIERGE &amp; INQUIRIES
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-[480px] text-[12px] leading-relaxed text-[#C4C5CB]">
            Arrange a private viewing, request condition reports, or inquire
            directly via WhatsApp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div data-scroll-reveal className="space-y-6 border border-[#C4C5CB]/25 p-6 md:col-span-5">
            <div>
              <span className="text-[9px] tracking-[0.16em] text-[#C4C5CB] uppercase">
                Direct Email
              </span>
              <p className="mt-1 text-xs">
                <a
                  href="mailto:inquiries@kadambari.com"
                  className="hover:text-[#D4C08B]"
                >
                  inquiries@kadambari.com
                </a>
              </p>
            </div>

            <div>
              <span className="text-[9px] tracking-[0.16em] text-[#C4C5CB] uppercase">
                WhatsApp Concierge
              </span>
              <p className="mt-1 text-xs">+800 409 8697</p>
              <a
                href="https://wa.me/8004098697"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block rounded-full border border-[#FFFFFF]/40 px-5 py-2 text-[9px] tracking-[0.16em] uppercase hover:border-[#FFFFFF]"
              >
                Open WhatsApp Chat
              </a>
            </div>
          </div>

          <form
            data-scroll-reveal
            onSubmit={handleSubmit}
            className="space-y-5 border border-[#C4C5CB]/25 p-6 md:col-span-7"
          >
                <div>
                  <label htmlFor="inquiry-name" className="block text-[9px] tracking-[0.14em] text-[#C4C5CB] uppercase">
                    Name
                  </label>
                  <input
                    id="inquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full border-b border-white/25 bg-transparent pb-2 text-xs text-[#FFFFFF] focus:border-[#FFFFFF] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-email" className="block text-[9px] tracking-[0.14em] text-[#C4C5CB] uppercase">
                    Email
                  </label>
                  <input
                    id="inquiry-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full border-b border-white/25 bg-transparent pb-2 text-xs text-[#FFFFFF] focus:border-[#FFFFFF] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="inquiry-message" className="block text-[9px] tracking-[0.14em] text-[#C4C5CB] uppercase">
                    Piece or Inquiry
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full border-b border-white/25 bg-transparent pb-2 text-xs text-[#FFFFFF] focus:border-[#FFFFFF] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#D4C08B] px-7 py-2.5 text-[9px] font-medium tracking-[0.18em] text-[#070707] uppercase transition-opacity hover:opacity-90"
                >
                  Open Email Draft
                </button>
            {prepared && <p role="status" className="text-xs text-[#C4C5CB]">Send the draft from your email app to complete your inquiry.</p>}
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
