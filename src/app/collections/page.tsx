import React from "react";
import { CollectionPageView } from "@/components/CollectionPageView";
import { getActiveProducts } from "@/data/products";

export default function AllCollectionsPage() {
  const products = getActiveProducts();

  return (
    <CollectionPageView
      activeSlug="all"
      meta={{
        scriptTitle: "All",
        capsTitle: "COLLECTIONS",
        description:
          "Heirloom adornments curated across Central Asia, South Asia, East Asia, and the Connoisseur's Collection.",
        heroImage: "/images/connoisseur-pedestal-hero.jpg",
      }}
      products={products}
    />
  );
}
