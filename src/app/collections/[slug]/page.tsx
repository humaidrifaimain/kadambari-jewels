import React from "react";
import { notFound } from "next/navigation";
import { CollectionPageView } from "@/components/CollectionPageView";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { getProductsByCollection } from "@/data/products";

export const instant = false;

export function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export default async function CollectionSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const products = getProductsByCollection(slug);

  return (
    <CollectionPageView
      activeSlug={slug}
      meta={{
        scriptTitle: collection.scriptTitle,
        capsTitle: collection.capsTitle,
        description: collection.description,
        heroImage: collection.heroImage,
        isArchive: collection.isArchive,
      }}
      products={products}
    />
  );
}
