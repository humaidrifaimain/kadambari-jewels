import { getCollectionBySlug, type CollectionSlug } from "@/data/collections";
import { HomeShowcase } from "./HomeShowcase";

const FEATURED: CollectionSlug[] = ["south-asia", "central-asia", "east-asia", "connoisseurs-collection"];

export function HomeCollectionsCarousel() {
  const items = FEATURED.flatMap((slug) => {
    const collection = getCollectionBySlug(slug);
    return collection
      ? [{ title: collection.navLabel, image: collection.portraitImage, href: "/collections/" + slug }]
      : [];
  });
  return <HomeShowcase kind="collection" items={items} />;
}
