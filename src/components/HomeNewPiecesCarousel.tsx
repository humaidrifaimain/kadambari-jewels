import { getProductBySlug } from "@/data/products";
import { HomeShowcase } from "./HomeShowcase";

// The approved cameo leads, with distinct photography in the neighbouring positions.
const SHOWCASE_SLUGS = [
  "byzantine-amulet",
  "antique-gold-cameo-pendant",
  "athenas-medallion-necklace",
  "samarkand-carnelian-seal",
  "heirloom-choker",
];

export function HomeNewPiecesCarousel() {
  const items = SHOWCASE_SLUGS.flatMap((slug) => {
    const piece = getProductBySlug(slug);
    return piece && !piece.sold && piece.stock > 0
      ? [{ title: piece.title, image: piece.image, href: "/products/" + slug, pieceSlug: slug }]
      : [];
  });
  const cameo = items.findIndex((item) => item.pieceSlug === "antique-gold-cameo-pendant");
  return <HomeShowcase kind="piece" items={items} initialIndex={Math.max(0, cameo)} />;
}
