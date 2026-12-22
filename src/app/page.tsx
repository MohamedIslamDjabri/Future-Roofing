import type { Metadata } from "next";
import { siteMetadata } from "@/Constants/data";
import { HeroSection } from "@/Components/Home/HeroSection";
import { ServicesOverviewSection } from "@/Components/Home/ServicesOverviewSection";
import { ProcessSection } from "@/Components/Home/ProcessSection";
import { GalleryPreviewSection } from "@/Components/Home/GalleryPreviewSection";
import { AboutSection } from "@/Components/Home/AboutSection";
import { WhyChooseUsSection } from "@/Components/Home/WhyChooseUsSection";
import { ReviewsSection } from "@/Components/Home/ReviewsSection";
import { QuoteAndFaqSection } from "@/Components/Home/QuoteAndFaqSection";
import { CtaBanner } from "@/Components/Home/CtaBanner";

export const metadata: Metadata = {
  title: siteMetadata.home.title,
  description: siteMetadata.home.description,
  openGraph: {
    title: siteMetadata.home.title,
    description: siteMetadata.home.description,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverviewSection />
      <ProcessSection />
      <GalleryPreviewSection />
      <AboutSection />
      <WhyChooseUsSection />
      <ReviewsSection />
      <QuoteAndFaqSection />
      <CtaBanner />
    </>
  );
}
