import { Hero } from "@/components/home/Hero";
import { ShopByAudience, FeaturedBrands, ShopByConcern, Collections, Journal, Trust, NewsletterBand } from "@/components/home/Sections";
import { ProductTabs } from "@/components/home/ProductTabs";
import { Spotlight } from "@/components/home/Spotlight";
import { RecentlyViewed } from "@/components/home/RecentlyViewed";

export default function Home() {
  return (
    <>
      <Hero />
      <ShopByAudience />
      <FeaturedBrands />
      <ProductTabs />
      <Spotlight />
      <ShopByConcern />
      <Collections />
      <RecentlyViewed />
      <Journal />
      <Trust />
      <NewsletterBand />
    </>
  );
}
