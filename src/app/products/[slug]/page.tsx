import React from "react";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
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

        <section className="relative w-full overflow-hidden bg-[#070707] py-4 md:py-8">
          <img
            src="/images/banner-archive-page.png"
            alt="A Treasured Past, Reborn — Kadambari antique archive pieces"
            className="mx-auto block h-auto w-full max-w-[1488px] object-contain [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]"
          />
        </section>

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
