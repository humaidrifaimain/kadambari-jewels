"use client";

import React, { useState } from "react";
import { Header } from "@/components/Header";
import { conciergeDraft, conciergeEmail } from "@/lib/concierge";
import { Footer } from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [prepared, setPrepared] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    window.location.href = conciergeDraft(
      "Private inquiry",
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        phone.trim() ? `Phone: ${phone.trim()}` : "",
        "",
        message.trim(),
      ]
        .filter(Boolean)
        .join("\n")
    );
    setPrepared(true);
  };

  return (
    <div className="min-h-screen bg-[#070707] text-[#FFFFFF]">
      <Header />

      <main className="mx-auto max-w-[960px] px-5 pt-14 pb-20 md:px-10 md:pt-20 md:pb-24">
        <div data-scroll-reveal className="text-center">
          <h1 className="flex flex-col items-center leading-none">
            <span className="font-script text-[52px] text-[#D4C08B] md:text-[66px]">
              Contact
            </span>
            <span className="-mt-1 text-[28px] font-light tracking-[0.06em] text-[#FFFFFF] uppercase md:text-[40px]">
              KADAMBARI JEWELS
            </span>
          </h1>
          <p className="mx-auto mt-4 max-w-[500px] text-[13px] leading-relaxed text-[#C4C5CB]">
            Reach out to us on Instagram or Facebook, or send us a message
            regarding any piece in the collection.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div
            data-scroll-reveal
            className="space-y-6 border border-[#C4C5CB]/35 p-6 md:col-span-5"
          >
            <div>
              <span className="text-[10px] tracking-[0.16em] text-[#D4C08B] uppercase">
                Email
              </span>
              <p className="mt-1 text-sm">
                <a
                  href={`mailto:${conciergeEmail}`}
                  className="text-[#FFFFFF] transition-colors hover:text-[#D4C08B]"
                >
                  {conciergeEmail}
                </a>
              </p>
            </div>

            <div>
              <span className="text-[10px] tracking-[0.16em] text-[#D4C08B] uppercase">
                Address
              </span>
              <p className="mt-1 text-sm leading-relaxed text-[#C4C5CB]">
                288 Laurel Wood Avenue
                <br />
                Singapore 275927
                <br />
                Singapore
              </p>
            </div>

            <div>
              <span className="text-[10px] tracking-[0.16em] text-[#D4C08B] uppercase">
                Social
              </span>
              <div className="mt-3 flex flex-wrap gap-3">
                <a
                  href="https://www.instagram.com/kadambarijewels/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full border border-[#D4C08B]/70 px-5 py-2 text-[10px] tracking-[0.16em] text-[#D4C08B] uppercase transition-colors hover:border-[#D4C08B] hover:bg-[#D4C08B] hover:text-[#070707]"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/kadambari.jewels/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full border border-[#C4C5CB]/45 px-5 py-2 text-[10px] tracking-[0.16em] text-[#FFFFFF] uppercase transition-colors hover:border-[#FFFFFF]"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <form
            data-scroll-reveal
            onSubmit={handleSubmit}
            className="space-y-5 border border-[#C4C5CB]/35 p-6 md:col-span-7"
          >
            <div>
              <label
                htmlFor="inquiry-name"
                className="block text-[10px] tracking-[0.14em] text-[#C4C5CB] uppercase"
              >
                Name
              </label>
              <input
                id="inquiry-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full border-b border-[#C4C5CB]/35 bg-transparent pb-2 text-sm text-[#FFFFFF] focus:border-[#D4C08B] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="inquiry-email"
                className="block text-[10px] tracking-[0.14em] text-[#C4C5CB] uppercase"
              >
                Email *
              </label>
              <input
                id="inquiry-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full border-b border-[#C4C5CB]/35 bg-transparent pb-2 text-sm text-[#FFFFFF] focus:border-[#D4C08B] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="inquiry-phone"
                className="block text-[10px] tracking-[0.14em] text-[#C4C5CB] uppercase"
              >
                Phone number
              </label>
              <input
                id="inquiry-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 w-full border-b border-[#C4C5CB]/35 bg-transparent pb-2 text-sm text-[#FFFFFF] focus:border-[#D4C08B] focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="inquiry-message"
                className="block text-[10px] tracking-[0.14em] text-[#C4C5CB] uppercase"
              >
                Comment
              </label>
              <textarea
                id="inquiry-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-1.5 w-full border-b border-[#C4C5CB]/35 bg-transparent pb-2 text-sm text-[#FFFFFF] focus:border-[#D4C08B] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-[#D4C08B] px-7 py-2.5 text-[10px] font-medium tracking-[0.18em] text-[#070707] uppercase transition-opacity hover:opacity-90"
            >
              Send
            </button>
            {prepared && (
              <p role="status" className="text-xs text-[#D4C08B]">
                Send the draft from your email app to complete your inquiry.
              </p>
            )}
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}
