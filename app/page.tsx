import Loading from "@/components/loading";
import { BrandStory } from "@/components/home/brand-story";
import { CartDrawer, CartProvider } from "@/components/home/cart";
import { EditorialBanner } from "@/components/home/editorial-banner";
import { FeatureSplit } from "@/components/home/feature-split";
import { Footer } from "@/components/home/footer";
import { Hero } from "@/components/home/hero";
import { HomeReveal } from "@/components/home/home-reveal";
import { ProductSection } from "@/components/home/product-section";
import { StoreList } from "@/components/home/store-list";
import { TrustStrip } from "@/components/home/trust-strip";
import Nav from "@/components/sections/nav";
import { homeData } from "@/data/home";

export default function HomePage() {
  const [firstCollection, secondCollection] = homeData.productSections;
  const [firstBanner, secondBanner] = homeData.editorialBanners;

  return (
    <>
      <Loading />
      <Nav />
      <CartProvider>
        <HomeReveal>
          <div data-reveal>
            <Hero />
          </div>
          <div data-reveal>
            <BrandStory />
          </div>
          <div data-reveal>
            <EditorialBanner banner={firstBanner} />
          </div>
          <div data-reveal>
            <ProductSection section={firstCollection} />
          </div>
          <div data-reveal>
            <EditorialBanner banner={secondBanner} />
          </div>
          <div data-reveal>
            <ProductSection section={secondCollection} />
          </div>
          <div data-reveal>
            <FeatureSplit />
          </div>
          <div data-reveal>
            <StoreList />
          </div>
          <div data-reveal>
            <TrustStrip />
          </div>
          <div data-reveal>
            <Footer />
          </div>
        </HomeReveal>
        <CartDrawer />
      </CartProvider>
    </>
  );
}
