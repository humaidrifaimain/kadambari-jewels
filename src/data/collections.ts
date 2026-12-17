export type CollectionSlug =
  | "central-asia"
  | "south-asia"
  | "east-asia"
  | "connoisseurs-collection"
  | "sold-archive";

export interface CollectionMeta {
  slug: CollectionSlug;
  scriptTitle: string;
  capsTitle: string;
  navLabel: string;
  tabLabel: string;
  description: string;
  heroImage: string;
  portraitImage: string;
  isArchive?: boolean;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    slug: "central-asia",
    scriptTitle: "Central Asia",
    capsTitle: "COLLECTION",
    navLabel: "Central Asia",
    tabLabel: "CENTRAL ASIA",
    description:
      "Silk Road heirloom adornments wrought in hammered 22K gold, carnelian, and ancient turquoise.",
    heroImage: "/images/connoisseur-pedestal.jpg",
    portraitImage: "/images/portrait-central-asia.jpg",
  },
  {
    slug: "south-asia",
    scriptTitle: "South Asia",
    capsTitle: "COLLECTION",
    navLabel: "South Asia",
    tabLabel: "SOUTH ASIA",
    description:
      "Royal courtly treasures featuring uncut emeralds, Basra pearls, and intricate Kundan and filigree work.",
    heroImage: "/images/connoisseur-pedestal.jpg",
    portraitImage: "/images/portrait-south-asia.jpg",
  },
  {
    slug: "east-asia",
    scriptTitle: "East Asia",
    capsTitle: "COLLECTION",
    navLabel: "East Asia",
    tabLabel: "EAST ASIA",
    description:
      "Imperial jade, carved filigree gold, and heirloom ornaments preserved from dynastic ateliers.",
    heroImage: "/images/connoisseur-pedestal.jpg",
    portraitImage: "/images/portrait-east-asia.jpg",
  },
  {
    slug: "connoisseurs-collection",
    scriptTitle: "Connoisseur's",
    capsTitle: "COLLECTION",
    navLabel: "Connoisseur's Collection",
    tabLabel: "CONNOISSEUR'S",
    description:
      "Gold filigree, carved cameos, and rare stones, selected for the most discerning eye.",
    heroImage: "/images/connoisseur-pedestal-hero.jpg",
    portraitImage: "/images/connoisseur-pedestal-hero.jpg",
  },
  {
    slug: "sold-archive",
    scriptTitle: "Sold",
    capsTitle: "ARCHIVE",
    navLabel: "Sold Archive",
    tabLabel: "SOLD ARCHIVE",
    description:
      "A permanent record of museum-grade pieces that have found private collections around the world.",
    heroImage: "/images/hero-sold-archive.jpg",
    portraitImage: "/images/portrait-central-asia.jpg",
    isArchive: true,
  },
];

export const MAIN_COLLECTION_SLUGS: CollectionSlug[] = [
  "central-asia",
  "south-asia",
  "east-asia",
  "connoisseurs-collection",
];

export function getCollectionBySlug(slug: string): CollectionMeta | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}
