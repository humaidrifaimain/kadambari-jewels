import React from "react";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { CurvedBanner } from "@/components/CurvedBanner";
import { Footer } from "@/components/Footer";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { RelatedPiecesCarousel } from "@/components/RelatedPiecesCarousel";
import { getCollectionBySlug } from "@/data/collections";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/data/products";

export const instant = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const collection = getCollectionBySlug(product.collection);
  const relatedPieces = getRelatedProducts(product.slug, 4);

  return (
    <div className="min-h-screen bg-[#070707] text-[#FFFFFF]">
      <Header variant="detail" />

      <main>
        <ProductDetailClient
          key={product.slug}
          product={product}
          collectionName={collection?.navLabel ?? "Collection"}
        />

        {/* Curved Craftsmanship Banner */}
        <CurvedBanner
          imageSrc="/images/banner-craftsmanship.jpg"
          imageAlt="Crafted by hand, preserved through centuries"
          heightClassName="h-[220px] sm:h-[280px] md:h-[330px]"
        >
          <div className="text-center">
            <p className="font-script text-[36px] leading-none text-[#D4C08B] sm:text-[44px] md:text-[54px]">
              Crafted by hand,
            </p>
            <p className="mt-1 text-[17px] font-light tracking-[0.02em] text-[#FFFFFF] sm:text-[22px] md:text-[28px]">
              preserved through{" "}
              <span className="font-serif-italic text-[20px] sm:text-[26px] md:text-[32px]">
                centuries
              </span>
            </p>
          </div>
        </CurvedBanner>

        {/* Related Pieces Carousel */}
        <RelatedPiecesCarousel
          key={product.slug}
          pieces={relatedPieces}
          collectionSlug={product.collection}
        />
      </main>

      <Footer />
    </div>
  );
}
