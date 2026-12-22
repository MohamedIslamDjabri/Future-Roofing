import type { Metadata } from "next";
import { contactPageContent, siteMetadata } from "@/Constants/data";
import { PageHero } from "@/Components/Common/PageHero";
import { ContactInfoCard } from "@/Components/Contact/ContactInfoCard";
import { QuoteForm } from "@/Components/Forms/QuoteForm";
import { Reveal } from "@/Components/Layout/Reveal";

export const metadata: Metadata = {
  title: siteMetadata.contact.title,
  description: siteMetadata.contact.description,
  openGraph: {
    title: siteMetadata.contact.title,
    description: siteMetadata.contact.description,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow={contactPageContent.eyebrow}
        headlineLeading={contactPageContent.headlineLeading}
        headlineAccent={contactPageContent.headlineAccent}
        description={contactPageContent.description}
        backgroundImage={contactPageContent.bannerImage}
        backgroundImageAlt={contactPageContent.bannerImageAlt}
      />

      <section className="bg-surface py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <Reveal className="lg:col-span-5">
            <ContactInfoCard />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <QuoteForm showServiceSelect />
          </Reveal>
        </div>
      </section>
    </>
  );
}
