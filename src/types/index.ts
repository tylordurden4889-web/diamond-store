export type Gender = "MEN" | "WOMEN" | "UNISEX" | "KIDS";

export interface ProductVariant {
  id: string;
  size?: string;
  color?: string;
  colorHex?: string;
  stock: number;
  sku: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  description: string;
  material?: string;
  careInfo?: string;
  /** price in LKR minor units (e.g. 8500 LKR = 850000) */
  price: number;
  compareAt?: number;
  currency: string;
  images: string[];
  videoUrl?: string;
  category: string;
  categorySlug: string;
  tags: string[];
  gender: Gender;
  collection?: string;
  featured?: boolean;
  trending?: boolean;
  newArrival?: boolean;
  bestSeller?: boolean;
  flashSale?: boolean;
  rating: number;
  ratingCount: number;
  variants: ProductVariant[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  slug: string;
  image: string;
  size?: string;
  color?: string;
  unitPrice: number;
  quantity: number;
}

export interface Address {
  fullName: string;
  phone: string;
  whatsapp?: string;
  line1: string;
  line2?: string;
  city: string;
  district: string;
  province: string;
  postalCode: string;
  notes?: string;
}
