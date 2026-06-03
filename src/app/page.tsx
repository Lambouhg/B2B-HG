import { Hero } from "@/components/home/hero";
import { TrustStrip } from "@/components/home/trust-strip";
import { CategoryGrid } from "@/components/home/category-grid";
import { OemTeaser } from "@/components/home/oem-teaser";
import { FeaturedProjects } from "@/components/home/featured-projects";
import { WhyUs } from "@/components/home/why-us";
import { CtaStrip } from "@/components/home/cta-strip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <CategoryGrid />
      <OemTeaser />
      <FeaturedProjects />
      <WhyUs />
      <CtaStrip />
    </>
  );
}
