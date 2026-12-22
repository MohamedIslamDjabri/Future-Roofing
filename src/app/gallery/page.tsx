import type { Metadata } from "next";
import { galleryPageContent, siteMetadata } from "@/Constants/data";
import { PageHero } from "@/Components/Common/PageHero";
import { GalleryGrid } from "@/Components/Gallery/GalleryGrid";

export const metadata: Metadata = {
  title: siteMetadata.gallery.title,
  description: siteMetadata.gallery.description,
  openGraph: {
    title: siteMetadata.gallery.title,
    description: siteMetadata.gallery.description,
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow={galleryPageContent.eyebrow}
        headlineLeading={galleryPageContent.headlineLeading}
        headlineAccent={galleryPageContent.headlineAccent}
        description={galleryPageContent.description}
        backgroundImage={galleryPageContent.bannerImage}
        backgroundImageAlt={galleryPageContent.bannerImageAlt}
      />
      <section className="bg-surface">
        <GalleryGrid />
      </section>
    </>
  );
}
