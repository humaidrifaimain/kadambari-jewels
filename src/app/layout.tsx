import type { Metadata } from "next";
import { Inter, Pinyon_Script, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchModal } from "@/components/SearchModal";
import { ScrollReveals } from "@/components/ScrollReveals";
import { MobileMenu } from "@/components/MobileMenu";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
});

const pinyonScript = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-pinyon",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: "KADAMBARI. | Curated Archive of Antique & Heirloom Adornment",
  description:
    "An exquisite archive of antique ornamentation, curated across 30 one-of-a-kind heirloom pieces across Central Asia, South Asia, East Asia, and the Connoisseur's Collection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${pinyonScript.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen bg-[#0D0C0B] text-[#F2EFE9] antialiased">
        <StoreProvider>
          {children}
          <CartDrawer />
          <SearchModal />
          <MobileMenu />
          <ScrollReveals />
        </StoreProvider>
      </body>
    </html>
  );
}
