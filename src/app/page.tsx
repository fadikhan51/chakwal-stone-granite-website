import {
  FeaturedStoneSection,
  HeroSection,
  IntroSection,
  ProductShowcaseSection,
  WhyChooseUsSection,
} from "@/components/home";
import { getHomeContent } from "@/lib/content";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHomeContent();

  return {
    title: content.meta.title,
    description: content.meta.description,
  };
}

export default async function HomePage() {
  const content = await getHomeContent();

  return (
    <>
      <HeroSection content={content.hero} />
      <IntroSection content={content.intro} />
      <ProductShowcaseSection content={content.collection} />
      <FeaturedStoneSection content={content.featured} />
      <WhyChooseUsSection content={content.whyChooseUs} />
    </>
  );
}
