import { Hero } from "@/components/home/hero";
import { TrustStrip } from "@/components/home/trust-strip";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { ProductRail } from "@/components/home/product-rail";
import { FlashSale } from "@/components/home/flash-sale";
import { BrandStory } from "@/components/home/brand-story";
import { Testimonials } from "@/components/home/testimonials";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { RecentlyViewedRail } from "@/components/home/recently-viewed-rail";
import { products } from "@/data/products";

export default function HomePage() {
  const trending = products.filter((p) => p.trending);
  const newArrivals = products.filter((p) => p.newArrival);
  const bestSellers = products.filter((p) => p.bestSeller);
  const flash = products.filter((p) => p.flashSale);

  return (
    <>
      <Hero />
      <TrustStrip />
      <FeaturedCollections />
      <ProductRail
        eyebrow="Now Trending"
        title="What everyone is wearing"
        href="/shop?sort=trending"
        products={trending}
      />
      <FlashSale products={flash} />
      <ProductRail
        eyebrow="Just Landed"
        title="New Arrivals"
        href="/shop?sort=newest"
        products={newArrivals}
      />
      <BrandStory />
      <ProductRail
        eyebrow="Hall of Fame"
        title="Best Sellers"
        href="/shop?sort=bestseller"
        products={bestSellers}
      />
      <Testimonials />
      <InstagramGallery />
      <RecentlyViewedRail />
    </>
  );
}
