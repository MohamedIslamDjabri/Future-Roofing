"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { galleryItems, galleryPageContent, homeSectionHeadings } from "@/Constants/data";
import { SafeImage } from "@/Components/Common/SafeImage";
import { Reveal, StaggerGroup, StaggerItem } from "@/Components/Layout/Reveal";
import { ARCHITECTURAL_EASE } from "@/Components/Layout/motionVariants";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";

export function GalleryPreviewSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReducedMotion = useSafeReducedMotion();

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % galleryItems.length));
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + galleryItems.length) % galleryItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex]);

  const activeItem = selectedIndex !== null ? galleryItems[selectedIndex] : null;

  return (
    <section className="bg-navy text-on-navy py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-bright mb-2">
              {homeSectionHeadings.galleryEyebrow}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight uppercase text-balance">
              {homeSectionHeadings.galleryTitle}
            </h2>
          </div>

          <Link
            href={homeSectionHeadings.galleryCtaHref}
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-navy-surface px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-on-navy transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:bg-white/10 hover:border-white/40 whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>{homeSectionHeadings.galleryCtaLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, idx) => (
            <StaggerItem key={item.id}>
              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="group relative block w-full aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-navy-surface text-left transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:border-accent-bright/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
              >
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackLabel={item.cardTitle}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-surface/90 via-navy-surface/25 to-transparent transition-opacity duration-300 group-hover:opacity-95"
                />
                <div className="absolute bottom-0 inset-x-0 p-5 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                  <p className="font-display font-bold text-base text-on-navy leading-snug">
                    {item.cardTitle}
                  </p>
                  <p className="text-xs text-navy-muted mt-0.5">{item.location}</p>
                </div>
              </button>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <AnimatePresence>
        {activeItem && selectedIndex !== null ? (
          <motion.div
            key="home-gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedIndex(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
          >
            <button
              type="button"
              aria-label={galleryPageContent.closeLightboxLabel}
              onClick={() => setSelectedIndex(null)}
              className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-all duration-200 hover:scale-105"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label={galleryPageContent.previousImageLabel}
              onClick={() =>
                setSelectedIndex((selectedIndex - 1 + galleryItems.length) % galleryItems.length)
              }
              className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-all duration-200 hover:scale-105 mr-4 shrink-0"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
              className="max-w-4xl w-full rounded-2xl overflow-hidden bg-navy-surface border border-white/15 shadow-2xl"
            >
              <div className="relative aspect-[16/10] w-full bg-black">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                  fallbackLabel={activeItem.title}
                />
              </div>
              <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent-bright">
                    {activeItem.categoryLabel} · {activeItem.location}
                  </p>
                  <h3 className="font-display font-bold text-lg text-on-navy mt-1">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-navy-muted mt-1">{activeItem.description}</p>
                </div>
                <Link
                  href={`/services/${activeItem.relatedServiceSlug}`}
                  onClick={() => setSelectedIndex(null)}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-accent-ink hover:bg-[#9c5d3b] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <span>{galleryPageContent.viewServiceLabel}</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </motion.div>

            <button
              type="button"
              aria-label={galleryPageContent.nextImageLabel}
              onClick={() => setSelectedIndex((selectedIndex + 1) % galleryItems.length)}
              className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-all duration-200 hover:scale-105 ml-4 shrink-0"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
