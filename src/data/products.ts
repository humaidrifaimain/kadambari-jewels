import { CollectionSlug } from "./collections";

export interface ProductSpecs {
  origin: string;
  materials: string;
  dimensions: string;
  weight: string;
  condition: string;
}

export interface Product {
  slug: string;
  scriptTitle?: string;
  title: string;
  subtitle: string;
  era: string;
  priceUsd: number;
  collection: Exclude<CollectionSlug, "sold-archive">;
  stock: number;
  sold: boolean;
  isNew?: boolean;
  image: string;
  gallery: string[];
  specs: ProductSpecs;
}

export const PRODUCTS: Product[] = [
  // =========================================================================
  // CONNOISSEUR'S COLLECTION (8 active curated pieces)
  // =========================================================================
  {
    slug: "byzantine-amulet",
    scriptTitle: "Byzantine",
    title: "BYZANTINE AMULET",
    subtitle: "18K Gold · Antique Emerald",
    era: "Heirloom Antique · Circa 19th Century",
    priceUsd: 14200,
    collection: "connoisseurs-collection",
    stock: 1,
    sold: false,
    isNew: true,
    image: "/images/product-byzantine-amulet.jpg",
    gallery: [
      "/images/product-byzantine-amulet.jpg",
    ],
    specs: {
      origin: "Eastern Mediterranean / Antique",
      materials: "18K Granulated Gold, Square-Cut Antique Emerald",
      dimensions: "45cm Chain, 3.8cm Pendant",
      weight: "48.2g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "heirloom-choker",
    scriptTitle: "Heirloom",
    title: "HEIRLOOM CHOKER",
    subtitle: "22K Gold · Natural Basra Pearls",
    era: "Heirloom Antique · Late 19th Century",
    priceUsd: 18500,
    collection: "connoisseurs-collection",
    stock: 1,
    sold: false,
    image: "/images/product-heirloom-choker.jpg",
    gallery: [
      "/images/product-heirloom-choker.jpg",
    ],
    specs: {
      origin: "South Asia / Royal Atelier",
      materials: "22K Gold, Natural Uncultured Basra Pearls",
      dimensions: "36cm Inner Circumference, 3.2cm Width",
      weight: "96.5g",
      condition: "Pristine Heirloom / Original Silk Cord",
    },
  },
  {
    slug: "archival-signet-ring",
    scriptTitle: "Archival",
    title: "ARCHIVAL SIGNET RING",
    subtitle: "Carved Carnelian · Antique Gold",
    era: "Heirloom Antique · Circa 1880",
    priceUsd: 9800,
    collection: "connoisseurs-collection",
    stock: 1,
    sold: false,
    image: "/images/product-signet-ring.jpg",
    gallery: [
      "/images/product-signet-ring.jpg",
    ],
    specs: {
      origin: "Central Asia / Antique",
      materials: "22K Hammered Gold, Intaglio Carved Red Carnelian",
      dimensions: "Ring Size US 7.5, 1.8cm Bezel",
      weight: "22.4g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "helenic-ear-pendants",
    scriptTitle: "Helenic",
    title: "HELENIC EAR PENDANTS",
    subtitle: "Filigree Gold · Ancient Garnet",
    era: "Heirloom Antique · Circa 19th Century",
    priceUsd: 14200,
    collection: "connoisseurs-collection",
    stock: 1,
    sold: false,
    image: "/images/product-helenic-pendants.jpg",
    gallery: [
      "/images/product-helenic-pendants.jpg",
    ],
    specs: {
      origin: "Aegean / Classical Revival",
      materials: "22K Gold Filigree, Cabochon Almandine Garnets",
      dimensions: "5.4cm Drop, 1.9cm Width",
      weight: "26.8g (pair)",
      condition: "Pristine Heirloom / Original Hook Clasps",
    },
  },
  {
    slug: "mughal-rosette-necklace",
    scriptTitle: "Mughal",
    title: "MUGHAL ROSETTE NECKLACE",
    subtitle: "Uncut Diamonds & Enamel",
    era: "Heirloom Antique · Circa 1860",
    priceUsd: 18500,
    collection: "connoisseurs-collection",
    stock: 1,
    sold: false,
    image: "/images/product-mughal-rosette.jpg",
    gallery: [
      "/images/product-mughal-rosette.jpg",
    ],
    specs: {
      origin: "Northern India / Imperial Court",
      materials: "22K Gold, Polki Uncut Diamonds, Meenakari Enamel",
      dimensions: "40cm Length, 4.5cm Rosette Pendant",
      weight: "118.0g",
      condition: "Museum Grade / Intact Reverse Enamel",
    },
  },
  {
    slug: "temple-repousse-cuff",
    scriptTitle: "Temple",
    title: "TEMPLE REPOUSSÉ CUFF",
    subtitle: "22K Hammered Gold & Ruby",
    era: "Heirloom Antique · Circa 19th Century",
    priceUsd: 9900,
    collection: "connoisseurs-collection",
    stock: 1,
    sold: false,
    image: "/images/product-temple-cuff.jpg",
    gallery: [
      "/images/product-temple-cuff.jpg",
    ],
    specs: {
      origin: "Southern India / Temple Atelier",
      materials: "22K Repoussé Gold, Burmese Cabochon Rubies",
      dimensions: "6.2cm Inner Diameter, 3.4cm Cuff Height",
      weight: "84.6g",
      condition: "Pristine Heirloom / Hinged Pin Closure",
    },
  },
  {
    slug: "imperial-medallion-ruby",
    scriptTitle: "Imperial",
    title: "IMPERIAL RUBY MEDALLION",
    subtitle: "22K Gold · Cameo & Burmese Ruby",
    era: "Heirloom Antique · Circa 1890",
    priceUsd: 21400,
    collection: "connoisseurs-collection",
    stock: 1,
    sold: false,
    isNew: true,
    image: "/images/product-medallion-ruby.jpg",
    gallery: [
      "/images/product-medallion-ruby.jpg",
    ],
    specs: {
      origin: "Mediterranean / Connoisseur Archive",
      materials: "22K Gold, Classical Gold Relief Cameo, Rubies",
      dimensions: "46cm Chain, 4.4cm Octagonal Medallion",
      weight: "64.2g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "sovereign-pearl-collar",
    scriptTitle: "Sovereign",
    title: "SOVEREIGN PEARL COLLAR",
    subtitle: "22K Gold · Crescent Filigree",
    era: "Heirloom Antique · Circa 1875",
    priceUsd: 26000,
    collection: "connoisseurs-collection",
    stock: 1,
    sold: false,
    image: "/images/product-antique-collar.jpg",
    gallery: [
      "/images/product-antique-collar.jpg",
    ],
    specs: {
      origin: "South Asia / Antique",
      materials: "22K Gold Crescent Filigree, Natural Seed Pearls",
      dimensions: "39cm Collar Length, 5.2cm Front Drop",
      weight: "128.0g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },

  // =========================================================================
  // SOUTH ASIA COLLECTION (8 active curated pieces)
  // =========================================================================
  {
    slug: "athenas-medallion-necklace",
    scriptTitle: "Athena's",
    title: "MEDALLION NECKLACE",
    subtitle: "22K Gold Filigree · Emeralds & Rubies",
    era: "Heirloom Antique · Circa 19th Century",
    priceUsd: 34500,
    collection: "south-asia",
    stock: 1,
    sold: false,
    isNew: true,
    image: "/images/product-athena-main.jpg",
    gallery: [
      "/images/product-athena-main.jpg",
      "/images/product-athena-thumb-1.jpg",
      "/images/product-athena-thumb-2.jpg",
      "/images/product-athena-thumb-3.jpg",
    ],
    specs: {
      origin: "South Asia / Antique",
      materials: "22K Gold Filigree, Uncut Emeralds, Rubies",
      dimensions: "42cm Length, 6.5cm Pendant Drop",
      weight: "142.4g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "antique-gold-cameo-pendant",
    scriptTitle: "Antique Gold",
    title: "ANTIQUE GOLD CAMEO PENDANT",
    subtitle: "18K Gold · Carved Shell Cameo",
    era: "Heirloom Antique · Circa 1885",
    priceUsd: 11800,
    collection: "south-asia",
    stock: 1,
    sold: false,
    isNew: true,
    image: "/images/product-cameo-pendant.jpg",
    gallery: [
      "/images/product-cameo-pendant.jpg",
    ],
    specs: {
      origin: "South Asia / Colonial Atelier",
      materials: "18K Rope-Twist Gold, Hand-Carved Shell Cameo",
      dimensions: "48cm Chain, 4.2cm Oval Pendant",
      weight: "38.6g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "deccan-emerald-guluband",
    title: "DECCAN EMERALD GULUBAND",
    subtitle: "22K Gold · Uncut Emeralds",
    era: "Heirloom Antique · Circa 1870",
    priceUsd: 22800,
    collection: "south-asia",
    stock: 1,
    sold: false,
    image: "/images/product-antique-collar.jpg",
    gallery: [
      "/images/product-antique-collar.jpg",
    ],
    specs: {
      origin: "Deccan Plateau / South Asia",
      materials: "22K Gold, Zambian Uncut Emeralds, Basra Pearls",
      dimensions: "38cm Collar, 3.8cm Plaque",
      weight: "110.2g",
      condition: "Pristine Heirloom / Original Silk Tie",
    },
  },
  {
    slug: "jaipur-meenakari-jhumka",
    title: "JAIPUR MEENAKARI JHUMKA",
    subtitle: "22K Gold · Polki & Enamel",
    era: "Heirloom Antique · Circa 1900",
    priceUsd: 12400,
    collection: "south-asia",
    stock: 1,
    sold: false,
    image: "/images/product-helenic-pendants.jpg",
    gallery: [
      "/images/product-helenic-pendants.jpg",
    ],
    specs: {
      origin: "Jaipur / Rajasthan",
      materials: "22K Gold, Polki Diamonds, Crimson Meenakari",
      dimensions: "5.8cm Drop, 2.2cm Bell Diameter",
      weight: "42.0g (pair)",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "tanjore-ruby-kada",
    title: "TANJORE RUBY KADA",
    subtitle: "22K Gold · Cabochon Rubies",
    era: "Heirloom Antique · Circa 1880",
    priceUsd: 15600,
    collection: "south-asia",
    stock: 1,
    sold: false,
    image: "/images/product-temple-cuff.jpg",
    gallery: [
      "/images/product-temple-cuff.jpg",
    ],
    specs: {
      origin: "Thanjavur / South India",
      materials: "22K Solid Gold, Kemp Rubies",
      dimensions: "6.0cm Diameter, 2.8cm Width",
      weight: "92.4g",
      condition: "Pristine Heirloom / Screw Clasp",
    },
  },
  {
    slug: "nizam-pearl-satlada",
    title: "NIZAM PEARL SATLADA",
    subtitle: "22K Gold · Basra Pearls",
    era: "Heirloom Antique · Circa 1890",
    priceUsd: 29500,
    collection: "south-asia",
    stock: 1,
    sold: false,
    image: "/images/product-heirloom-choker.jpg",
    gallery: [
      "/images/product-heirloom-choker.jpg",
    ],
    specs: {
      origin: "Hyderabad / South Asia",
      materials: "22K Gold, Natural Basra Pearls, Emeralds",
      dimensions: "44cm Multi-Strand Length",
      weight: "136.0g",
      condition: "Museum Grade / Restored Silk Threading",
    },
  },
  {
    slug: "mysore-gandaberunda-locket",
    title: "MYSORE GANDABERUNDA LOCKET",
    subtitle: "22K Gold · Spinel & Ruby",
    era: "Heirloom Antique · Circa 1910",
    priceUsd: 16900,
    collection: "south-asia",
    stock: 1,
    sold: false,
    image: "/images/product-byzantine-amulet.jpg",
    gallery: [
      "/images/product-byzantine-amulet.jpg",
    ],
    specs: {
      origin: "Mysore / South India",
      materials: "22K Repoussé Gold, Natural Spinels",
      dimensions: "44cm Chain, 4.5cm Crest",
      weight: "68.5g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "varanasi-filigree-band",
    title: "VARANASI FILIGREE BAND",
    subtitle: "22K Gold · Granulated Work",
    era: "Heirloom Antique · Circa 1895",
    priceUsd: 7400,
    collection: "south-asia",
    stock: 1,
    sold: false,
    image: "/images/product-filigree-bangle.jpg",
    gallery: [
      "/images/product-filigree-bangle.jpg",
    ],
    specs: {
      origin: "Varanasi / Northern India",
      materials: "22K Hand-Granulated Gold",
      dimensions: "Ring Size US 6.5, 1.2cm Band",
      weight: "19.8g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },

  // =========================================================================
  // CENTRAL ASIA COLLECTION (7 active curated pieces)
  // =========================================================================
  {
    slug: "samarkand-carnelian-seal",
    title: "SAMARKAND CARNELIAN SEAL",
    subtitle: "22K Gold · Engraved Carnelian",
    era: "Heirloom Antique · Circa 1865",
    priceUsd: 11200,
    collection: "central-asia",
    stock: 1,
    sold: false,
    isNew: true,
    image: "/images/product-signet-ring.jpg",
    gallery: [
      "/images/product-signet-ring.jpg",
    ],
    specs: {
      origin: "Samarkand / Silk Road",
      materials: "22K Hammered Gold, Intaglio Carnelian",
      dimensions: "Ring Size US 8, 2.0cm Bezel",
      weight: "24.6g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "bukhara-medallion-pectoral",
    title: "BUKHARA MEDALLION PECTORAL",
    subtitle: "22K Gold · Garnet & Turquoise",
    era: "Heirloom Antique · Circa 1875",
    priceUsd: 24500,
    collection: "central-asia",
    stock: 1,
    sold: false,
    image: "/images/product-mughal-rosette.jpg",
    gallery: [
      "/images/product-mughal-rosette.jpg",
    ],
    specs: {
      origin: "Bukhara / Central Asia",
      materials: "22K Gold Filigree, Nishapur Turquoise, Garnets",
      dimensions: "44cm Chain, 5.8cm Pectoral",
      weight: "112.0g",
      condition: "Museum Grade / Unrestored Patina",
    },
  },
  {
    slug: "khiva-hammered-cuff",
    title: "KHIVA HAMMERED CUFF",
    subtitle: "22K Gold · Carnelian Cabochon",
    era: "Heirloom Antique · Circa 1880",
    priceUsd: 13800,
    collection: "central-asia",
    stock: 1,
    sold: false,
    image: "/images/product-temple-cuff.jpg",
    gallery: [
      "/images/product-temple-cuff.jpg",
    ],
    specs: {
      origin: "Khiva / Uzbekistan",
      materials: "22K Hammered Gold, Carnelian",
      dimensions: "6.4cm Inner Diameter, 3.6cm Height",
      weight: "98.0g",
      condition: "Pristine Heirloom / Original Pin Clasp",
    },
  },
  {
    slug: "merv-talisman-pendant",
    title: "MERV TALISMAN PENDANT",
    subtitle: "18K Gold · Emerald & Filigree",
    era: "Heirloom Antique · Circa 1850",
    priceUsd: 16400,
    collection: "central-asia",
    stock: 1,
    sold: false,
    image: "/images/product-byzantine-amulet.jpg",
    gallery: [
      "/images/product-byzantine-amulet.jpg",
    ],
    specs: {
      origin: "Merv / Silk Road",
      materials: "18K Gold, Panjshir Emerald",
      dimensions: "46cm Chain, 4.0cm Talisman",
      weight: "52.4g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "kashgar-garnet-drops",
    title: "KASHGAR GARNET DROPS",
    subtitle: "22K Gold · Almandine Garnet",
    era: "Heirloom Antique · Circa 1890",
    priceUsd: 10900,
    collection: "central-asia",
    stock: 1,
    sold: false,
    image: "/images/product-helenic-pendants.jpg",
    gallery: [
      "/images/product-helenic-pendants.jpg",
    ],
    specs: {
      origin: "Kashgar / Silk Road",
      materials: "22K Gold Filigree, Almandine Garnets",
      dimensions: "5.2cm Drop",
      weight: "28.4g (pair)",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "fergana-collar-torque",
    title: "FERGANA COLLAR TORQUE",
    subtitle: "22K Gold · River Pearls",
    era: "Heirloom Antique · Circa 1870",
    priceUsd: 19200,
    collection: "central-asia",
    stock: 1,
    sold: false,
    image: "/images/product-antique-collar.jpg",
    gallery: [
      "/images/product-antique-collar.jpg",
    ],
    specs: {
      origin: "Fergana Valley / Central Asia",
      materials: "22K Gold, Freshwater River Pearls",
      dimensions: "38cm Collar",
      weight: "104.2g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "bactrian-gold-band",
    title: "BACTRIAN GOLD BAND",
    subtitle: "22K Gold · Granulated Rim",
    era: "Heirloom Antique · Circa 1840",
    priceUsd: 8600,
    collection: "central-asia",
    stock: 1,
    sold: false,
    image: "/images/product-filigree-bangle.jpg",
    gallery: [
      "/images/product-filigree-bangle.jpg",
    ],
    specs: {
      origin: "Bactria / Central Asia",
      materials: "22K Granulated Gold",
      dimensions: "Ring Size US 7, 1.4cm Band",
      weight: "21.0g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },

  // =========================================================================
  // EAST ASIA COLLECTION (7 active curated pieces)
  // =========================================================================
  {
    slug: "kyoto-filigree-medallion",
    title: "KYOTO FILIGREE MEDALLION",
    subtitle: "22K Gold · Imperial Jade",
    era: "Heirloom Antique · Meiji Era",
    priceUsd: 17800,
    collection: "east-asia",
    stock: 1,
    sold: false,
    image: "/images/product-byzantine-amulet.jpg",
    gallery: [
      "/images/product-byzantine-amulet.jpg",
    ],
    specs: {
      origin: "Kyoto / East Asia",
      materials: "22K Hand-Chased Gold, Jadeite",
      dimensions: "46cm Chain, 3.9cm Medallion",
      weight: "54.0g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "qing-pearl-collar",
    title: "QING PEARL COLLAR",
    subtitle: "22K Gold · Manchurian Pearls",
    era: "Heirloom Antique · Late 19th Century",
    priceUsd: 24000,
    collection: "east-asia",
    stock: 1,
    sold: false,
    image: "/images/product-heirloom-choker.jpg",
    gallery: [
      "/images/product-heirloom-choker.jpg",
    ],
    specs: {
      origin: "Beijing / East Asia",
      materials: "22K Gold, Natural Manchurian Pearls",
      dimensions: "37cm Choker",
      weight: "88.5g",
      condition: "Museum Grade / Unrestored Patina",
    },
  },
  {
    slug: "joseon-carnelian-ring",
    title: "JOSEON CARNELIAN RING",
    subtitle: "20K Gold · Carved Agate",
    era: "Heirloom Antique · Circa 1880",
    priceUsd: 9200,
    collection: "east-asia",
    stock: 1,
    sold: false,
    image: "/images/product-signet-ring.jpg",
    gallery: [
      "/images/product-signet-ring.jpg",
    ],
    specs: {
      origin: "Seoul / East Asia",
      materials: "20K Gold, Carved Red Agate",
      dimensions: "Ring Size US 7, 1.7cm Bezel",
      weight: "20.2g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "tang-cloud-cuff",
    title: "TANG CLOUD CUFF",
    subtitle: "24K Gold · Repoussé Scroll",
    era: "Heirloom Antique · Circa 1875",
    priceUsd: 15200,
    collection: "east-asia",
    stock: 1,
    sold: false,
    image: "/images/product-temple-cuff.jpg",
    gallery: [
      "/images/product-temple-cuff.jpg",
    ],
    specs: {
      origin: "Xi'an / East Asia",
      materials: "24K Repoussé Gold, Cabochon Ruby",
      dimensions: "6.1cm Inner Diameter",
      weight: "94.0g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "suzhou-floral-drops",
    title: "SUZHOU FLORAL DROPS",
    subtitle: "22K Gold · Garnet & Filigree",
    era: "Heirloom Antique · Circa 1890",
    priceUsd: 11400,
    collection: "east-asia",
    stock: 1,
    sold: false,
    image: "/images/product-helenic-pendants.jpg",
    gallery: [
      "/images/product-helenic-pendants.jpg",
    ],
    specs: {
      origin: "Suzhou / East Asia",
      materials: "22K Gold Filigree, Garnets",
      dimensions: "5.0cm Drop",
      weight: "24.8g (pair)",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "ming-dynasty-cameo",
    title: "MING RELIEF CAMEO",
    subtitle: "18K Gold · Carved Medallion",
    era: "Heirloom Antique · Circa 1860",
    priceUsd: 13600,
    collection: "east-asia",
    stock: 1,
    sold: false,
    image: "/images/product-cameo-pendant.jpg",
    gallery: [
      "/images/product-cameo-pendant.jpg",
    ],
    specs: {
      origin: "Nanjing / East Asia",
      materials: "18K Gold, Carved Shell Relief",
      dimensions: "46cm Chain, 4.0cm Pendant",
      weight: "36.4g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },
  {
    slug: "edo-engraved-band",
    title: "EDO ENGRAVED BAND",
    subtitle: "22K Gold · Chased Motifs",
    era: "Heirloom Antique · Late Edo",
    priceUsd: 7900,
    collection: "east-asia",
    stock: 1,
    sold: false,
    image: "/images/product-filigree-bangle.jpg",
    gallery: [
      "/images/product-filigree-bangle.jpg",
    ],
    specs: {
      origin: "Edo / Japan",
      materials: "22K Hand-Chased Gold",
      dimensions: "Ring Size US 7, 1.1cm Band",
      weight: "18.6g",
      condition: "Pristine Heirloom / Unrestored Patina",
    },
  },

  // =========================================================================
  // SOLD ARCHIVE (zero-stock items excluded from the 4 main collections)
  // =========================================================================
  {
    slug: "sold-palmyra-gold-collar",
    title: "PALMYRA GOLD COLLAR",
    subtitle: "22K Gold · Uncut Emeralds",
    era: "Heirloom Antique · Circa 1840",
    priceUsd: 38000,
    collection: "connoisseurs-collection",
    stock: 0,
    sold: true,
    image: "/images/product-antique-collar.jpg",
    gallery: [
      "/images/product-antique-collar.jpg",
    ],
    specs: {
      origin: "Levant / Private Archive",
      materials: "22K Gold, Uncut Emeralds",
      dimensions: "40cm Collar",
      weight: "148.0g",
      condition: "Sold · Private Collection, London",
    },
  },
  {
    slug: "sold-babylon-ruby-medallion",
    title: "BABYLON RUBY MEDALLION",
    subtitle: "22K Gold · Burmese Rubies",
    era: "Heirloom Antique · Circa 1865",
    priceUsd: 27500,
    collection: "south-asia",
    stock: 0,
    sold: true,
    image: "/images/product-medallion-ruby.jpg",
    gallery: [
      "/images/product-medallion-ruby.jpg",
    ],
    specs: {
      origin: "South Asia / Private Archive",
      materials: "22K Gold, Burmese Rubies",
      dimensions: "44cm Chain, 4.6cm Medallion",
      weight: "72.0g",
      condition: "Sold · Private Collection, Geneva",
    },
  },
  {
    slug: "sold-alexandria-signet",
    title: "ALEXANDRIA INTAGLIO SIGNET",
    subtitle: "22K Gold · Sardonyx Intaglio",
    era: "Heirloom Antique · Circa 1850",
    priceUsd: 12900,
    collection: "central-asia",
    stock: 0,
    sold: true,
    image: "/images/product-signet-ring.jpg",
    gallery: [
      "/images/product-signet-ring.jpg",
    ],
    specs: {
      origin: "Mediterranean / Private Archive",
      materials: "22K Gold, Carved Sardonyx",
      dimensions: "Ring Size US 8.5",
      weight: "25.4g",
      condition: "Sold · Private Collection, New York",
    },
  },
  {
    slug: "sold-rajput-rosette-haar",
    title: "RAJPUT ROSETTE HAAR",
    subtitle: "22K Gold · Polki & Enamel",
    era: "Heirloom Antique · Circa 1855",
    priceUsd: 31000,
    collection: "south-asia",
    stock: 0,
    sold: true,
    image: "/images/product-mughal-rosette.jpg",
    gallery: [
      "/images/product-mughal-rosette.jpg",
    ],
    specs: {
      origin: "Rajasthan / Private Archive",
      materials: "22K Gold, Polki Diamonds, Meenakari",
      dimensions: "42cm Necklace",
      weight: "132.0g",
      condition: "Sold · Private Collection, Mumbai",
    },
  },
];

export function getActiveProducts(): Product[] {
  return PRODUCTS.filter((p) => !p.sold && p.stock > 0);
}

export function getSoldProducts(): Product[] {
  return PRODUCTS.filter((p) => p.sold || p.stock === 0);
}

export function getProductsByCollection(slug: string): Product[] {
  if (slug === "sold-archive") {
    return getSoldProducts();
  }
  if (slug === "all") {
    return getActiveProducts();
  }
  return getActiveProducts().filter((p) => p.collection === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getNewPieces(): Product[] {
  return getActiveProducts().filter((p) => p.isNew);
}

export function getRelatedProducts(currentSlug: string, limit = 5): Product[] {
  const active = getActiveProducts().filter((p) => p.slug !== currentSlug);
  const priority = active.find((p) => p.slug === "imperial-medallion-ruby");
  const rest = active.filter((p) => p.slug !== "imperial-medallion-ruby");
  const ordered = priority ? [priority, ...rest] : rest;
  return ordered.slice(0, limit);
}
