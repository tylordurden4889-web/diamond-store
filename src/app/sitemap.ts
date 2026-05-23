import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const now = new Date();

  const staticUrls = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/faq",
    "/size-guide",
    "/policies/privacy",
    "/policies/terms",
    "/policies/returns",
    "/policies/shipping",
    "/sign-in",
    "/sign-up",
    "/wishlist",
  ].map((p) => ({
    url: `${base}${p || "/"}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: p === "" ? 1 : 0.7,
  }));

  const categoryUrls = categories.map((c) => ({
    url: `${base}/shop/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productUrls = products.map((p) => ({
    url: `${base}/product/${p.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticUrls, ...categoryUrls, ...productUrls];
}
