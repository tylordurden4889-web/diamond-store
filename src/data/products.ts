import type { Product } from "@/types";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
const shoeSizes = ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11", "UK 12"];

const colorPalette = [
  { color: "Onyx", hex: "#0A0A0A" },
  { color: "Ivory", hex: "#F5F1E8" },
  { color: "Stone", hex: "#A8A39A" },
  { color: "Ash", hex: "#5C5C5C" },
  { color: "Camel", hex: "#B68D5C" },
];

function makeVariants(productId: string, sizeList = sizes, colors = colorPalette.slice(0, 3)) {
  const variants = [];
  for (const c of colors) {
    for (const s of sizeList) {
      variants.push({
        id: `${productId}-${c.color}-${s}`,
        sku: `${productId}-${c.color.slice(0, 2).toUpperCase()}-${s}`,
        size: s,
        color: c.color,
        colorHex: c.hex,
        stock: Math.floor(Math.random() * 12) + 1,
      });
    }
  }
  return variants;
}

export const products: Product[] = [
  {
    id: "p-001",
    sku: "MN-CT-001",
    name: "Atelier Wool Overcoat",
    slug: "atelier-wool-overcoat",
    description:
      "A timeless silhouette cut from Italian double-faced wool. Tailored shoulders, peaked lapels, and a clean drop hem make this the cornerstone of an elevated wardrobe.",
    material: "100% Italian wool, viscose lining",
    careInfo: "Dry clean only. Store on a wide hanger.",
    price: 4250000,
    compareAt: 5500000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400&q=85",
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1400&q=85",
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1400&q=85",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=1400&q=85",
    ],
    category: "Men's Clothing",
    categorySlug: "mens",
    tags: ["coat", "outerwear", "wool"],
    gender: "MEN",
    collection: "Winter '26",
    featured: true,
    trending: true,
    bestSeller: true,
    rating: 4.9,
    ratingCount: 124,
    variants: makeVariants("p-001"),
  },
  {
    id: "p-002",
    sku: "MN-DR-002",
    name: "Silk Slip Midi Dress",
    slug: "silk-slip-midi-dress",
    description:
      "A bias-cut silhouette in lustrous silk satin. Adjustable straps and a hand-rolled hem deliver effortless evening polish.",
    material: "100% mulberry silk",
    careInfo: "Dry clean recommended. Cool iron only.",
    price: 3850000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1400&q=85",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1400&q=85",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1400&q=85",
      "https://images.unsplash.com/photo-1583846783214-7229a91b20ed?w=1400&q=85",
    ],
    category: "Women's Clothing",
    categorySlug: "womens",
    tags: ["dress", "silk", "evening"],
    gender: "WOMEN",
    collection: "Resort '26",
    featured: true,
    newArrival: true,
    rating: 4.8,
    ratingCount: 86,
    variants: makeVariants("p-002", sizes, colorPalette.slice(0, 4)),
  },
  {
    id: "p-003",
    sku: "MN-HD-003",
    name: "Heavyweight Box-Fit Hoodie",
    slug: "heavyweight-box-fit-hoodie",
    description:
      "560gsm loopback cotton with a relaxed boxy cut. Garment-dyed for a vintage hand-feel that softens with every wash.",
    material: "100% organic cotton, 560gsm",
    careInfo: "Machine wash cold. Tumble dry low.",
    price: 1850000,
    compareAt: 2200000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=1400&q=85",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1400&q=85",
      "https://images.unsplash.com/photo-1565693413579-8a73fcfc4936?w=1400&q=85",
    ],
    category: "Streetwear",
    categorySlug: "streetwear",
    tags: ["hoodie", "streetwear", "essential"],
    gender: "UNISEX",
    collection: "Core",
    trending: true,
    flashSale: true,
    bestSeller: true,
    rating: 4.7,
    ratingCount: 312,
    variants: makeVariants("p-003"),
  },
  {
    id: "p-004",
    sku: "MN-SN-004",
    name: "Runner Low-Top Sneaker",
    slug: "runner-low-top-sneaker",
    description:
      "Italian leather and engineered mesh on a sculpted midsole. Designed in Milan, finished in Portugal.",
    material: "Italian calfskin, recycled mesh, EVA midsole",
    careInfo: "Wipe clean with a damp cloth.",
    price: 3250000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400&q=85",
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=1400&q=85",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1400&q=85",
    ],
    category: "Shoes",
    categorySlug: "shoes",
    tags: ["sneaker", "leather", "runner"],
    gender: "UNISEX",
    featured: true,
    newArrival: true,
    rating: 4.8,
    ratingCount: 198,
    variants: makeVariants("p-004", shoeSizes, colorPalette.slice(0, 3)),
  },
  {
    id: "p-005",
    sku: "MN-BG-005",
    name: "Structured Leather Tote",
    slug: "structured-leather-tote",
    description:
      "Hand-finished pebbled leather with brushed brass hardware. Roomy interior with a removable laptop sleeve.",
    material: "Italian pebbled leather, suede lining",
    careInfo: "Condition leather every 6 months.",
    price: 5450000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1400&q=85",
      "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=1400&q=85",
      "https://images.unsplash.com/photo-1564222256577-45e728f60d3a?w=1400&q=85",
    ],
    category: "Bags",
    categorySlug: "bags",
    tags: ["tote", "leather", "bag"],
    gender: "WOMEN",
    featured: true,
    bestSeller: true,
    rating: 4.9,
    ratingCount: 67,
    variants: [
      { id: "p-005-Onyx", sku: "MN-BG-005-ON", color: "Onyx", colorHex: "#0A0A0A", stock: 8 },
      { id: "p-005-Camel", sku: "MN-BG-005-CA", color: "Camel", colorHex: "#B68D5C", stock: 5 },
      { id: "p-005-Ivory", sku: "MN-BG-005-IV", color: "Ivory", colorHex: "#F5F1E8", stock: 3 },
    ],
  },
  {
    id: "p-006",
    sku: "MN-WT-006",
    name: "Heritage Automatic Watch",
    slug: "heritage-automatic-watch",
    description:
      "Swiss automatic movement encased in 904L stainless steel. Sapphire crystal and a hand-stitched leather strap.",
    material: "904L steel, sapphire crystal, leather strap",
    careInfo: "Service every 3-5 years.",
    price: 12500000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=1400&q=85",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=1400&q=85",
      "https://images.unsplash.com/photo-1622434641406-a158123450f9?w=1400&q=85",
    ],
    category: "Watches",
    categorySlug: "watches",
    tags: ["watch", "automatic", "heritage"],
    gender: "UNISEX",
    featured: true,
    bestSeller: true,
    rating: 4.95,
    ratingCount: 42,
    variants: [
      { id: "p-006-onyx", sku: "MN-WT-006-ON", color: "Onyx", colorHex: "#0A0A0A", stock: 4 },
      { id: "p-006-silver", sku: "MN-WT-006-SV", color: "Silver", colorHex: "#C0C0C0", stock: 3 },
    ],
  },
  {
    id: "p-007",
    sku: "MN-SH-007",
    name: "Crisp Poplin Shirt",
    slug: "crisp-poplin-shirt",
    description:
      "Mother-of-pearl buttons, French seams, and a contemporary slim cut. The shirt that does it all.",
    material: "100% Egyptian cotton poplin",
    careInfo: "Machine wash cold. Iron while damp.",
    price: 1450000,
    compareAt: 1750000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=1400&q=85",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=1400&q=85",
      "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=1400&q=85",
    ],
    category: "Formal Wear",
    categorySlug: "formal",
    tags: ["shirt", "formal", "cotton"],
    gender: "MEN",
    trending: true,
    rating: 4.6,
    ratingCount: 154,
    variants: makeVariants("p-007"),
  },
  {
    id: "p-008",
    sku: "MN-JK-008",
    name: "Oversized Bomber Jacket",
    slug: "oversized-bomber-jacket",
    description:
      "Technical nylon with ribbed cuffs and a relaxed shoulder. Engineered for movement, finished for the streets.",
    material: "Technical recycled nylon, satin lining",
    careInfo: "Spot clean.",
    price: 2950000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1591047139756-eced27ee0c33?w=1400&q=85",
      "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=1400&q=85",
      "https://images.unsplash.com/photo-1521223890158-f9f7c3d5d504?w=1400&q=85",
    ],
    category: "Streetwear",
    categorySlug: "streetwear",
    tags: ["jacket", "bomber", "outerwear"],
    gender: "UNISEX",
    newArrival: true,
    flashSale: true,
    rating: 4.7,
    ratingCount: 89,
    variants: makeVariants("p-008"),
  },
  {
    id: "p-009",
    sku: "MN-PT-009",
    name: "Pleated Wide-Leg Trouser",
    slug: "pleated-wide-leg-trouser",
    description:
      "Fluid drape and a precise crease. Cut from Japanese tropical wool that breathes year-round.",
    material: "Japanese tropical wool",
    careInfo: "Dry clean.",
    price: 2250000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=1400&q=85",
      "https://images.unsplash.com/photo-1473966968600-fa801b3eedd2?w=1400&q=85",
    ],
    category: "Formal Wear",
    categorySlug: "formal",
    tags: ["trouser", "pleated", "wool"],
    gender: "WOMEN",
    featured: true,
    rating: 4.6,
    ratingCount: 53,
    variants: makeVariants("p-009"),
  },
  {
    id: "p-010",
    sku: "MN-TS-010",
    name: "Essential Heavyweight Tee",
    slug: "essential-heavyweight-tee",
    description:
      "240gsm garment-dyed cotton jersey. The everyday tee, refined.",
    material: "100% combed cotton, 240gsm",
    careInfo: "Machine wash cold.",
    price: 750000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1400&q=85",
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=1400&q=85",
    ],
    category: "Casual Wear",
    categorySlug: "casual",
    tags: ["tee", "essential", "cotton"],
    gender: "UNISEX",
    bestSeller: true,
    trending: true,
    rating: 4.8,
    ratingCount: 421,
    variants: makeVariants("p-010", sizes, colorPalette),
  },
  {
    id: "p-011",
    sku: "MN-SP-011",
    name: "Tech Performance Joggers",
    slug: "tech-performance-joggers",
    description:
      "Four-way stretch with bonded seams. Engineered for the gym, refined for the street.",
    material: "Recycled polyester, elastane",
    careInfo: "Machine wash cold.",
    price: 1650000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1518644961665-ed172691aaa1?w=1400&q=85",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=1400&q=85",
    ],
    category: "Sportswear",
    categorySlug: "sportswear",
    tags: ["joggers", "performance", "tech"],
    gender: "MEN",
    newArrival: true,
    rating: 4.5,
    ratingCount: 78,
    variants: makeVariants("p-011"),
  },
  {
    id: "p-012",
    sku: "MN-AC-012",
    name: "Italian Leather Belt",
    slug: "italian-leather-belt",
    description:
      "Vegetable-tanned leather with a brushed brass buckle. Made in Florence.",
    material: "Italian vegetable-tanned leather",
    careInfo: "Condition with leather balm.",
    price: 1250000,
    currency: "LKR",
    images: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1400&q=85",
      "https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=1400&q=85",
    ],
    category: "Accessories",
    categorySlug: "accessories",
    tags: ["belt", "leather", "accessories"],
    gender: "UNISEX",
    rating: 4.7,
    ratingCount: 91,
    variants: [
      { id: "p-012-32", sku: "MN-AC-012-32", size: "32", color: "Black", colorHex: "#0A0A0A", stock: 6 },
      { id: "p-012-34", sku: "MN-AC-012-34", size: "34", color: "Black", colorHex: "#0A0A0A", stock: 8 },
      { id: "p-012-36", sku: "MN-AC-012-36", size: "36", color: "Black", colorHex: "#0A0A0A", stock: 4 },
      { id: "p-012-32-tan", sku: "MN-AC-012-32-T", size: "32", color: "Tan", colorHex: "#B68D5C", stock: 5 },
      { id: "p-012-34-tan", sku: "MN-AC-012-34-T", size: "34", color: "Tan", colorHex: "#B68D5C", stock: 7 },
    ],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: string): Product[] {
  return products.filter((p) => p.categorySlug === slug);
}

export function getRelatedProducts(slug: string, limit = 4): Product[] {
  const current = getProductBySlug(slug);
  if (!current) return [];
  return products
    .filter((p) => p.slug !== slug && p.categorySlug === current.categorySlug)
    .slice(0, limit);
}
