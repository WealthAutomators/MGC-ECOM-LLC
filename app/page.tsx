import { HeroBanner } from "@/components/homepage/hero-banner";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { EditorialShowcase } from "@/components/homepage/editorial-showcase";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { EverydayLiving } from "@/components/homepage/everyday-living";
import { HomeUtility } from "@/components/homepage/home-utility";
import { BestSellers } from "@/components/homepage/best-sellers";
import { LifestyleEditorial } from "@/components/homepage/lifestyle-editorial";
import { SecondaryCollection } from "@/components/homepage/secondary-collection";
import { PromotionalBanner } from "@/components/homepage/promotional-banner";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryCarousel />
      <FeaturedCollection />
      <EditorialShowcase />
      <NewArrivals />
      <EverydayLiving />
      <HomeUtility />
      <BestSellers />
      <LifestyleEditorial />
      <SecondaryCollection />
      <PromotionalBanner />
      <AboutSection />
      <Newsletter />
    </>
  );
}
