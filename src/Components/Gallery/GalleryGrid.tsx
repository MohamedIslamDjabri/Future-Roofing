"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  galleryCategories,
  galleryItems,
  galleryPageContent,
} from "@/Constants/data";
import type { GalleryCategoryId } from "@/types";
import { SafeImage } from "@/Components/Common/SafeImage";
import { Reveal } from "@/Components/Layout/Reveal";
import { ARCHITECTURAL_EASE, snappySpring } from "@/Components/Layout/motionVariants";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";
import { cn } from "@/lib/utils";

export function GalleryGrid() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategoryId>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReducedMotion = useSafeReducedMotion();

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (categoryId: GalleryCategoryId) => {
    setActiveCategory(categoryId);
    setSelectedIndex(null);
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, filteredItems.length]);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      {/* Category Filter Buttons */}
      <Reveal y={12}>
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-2.5 mb-10"
        >
          {galleryCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCategoryChange(category.id)}
                className={cn(
                  "relative rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isActive
                    ? "text-on-navy"
                    : "text-ink hover:bg-surface-high border border-outline-soft/70 bg-surface-low"
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "gallery-active-tab"}
                    transition={snappySpring}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-navy shadow-sm"
                  />
                ) : null}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Grid */}
      {filteredItems.length === 0 ? (
        <p className="text-center py-12 text-ink-muted">
          {galleryPageContent.emptyMessage}
        </p>
      ) : (
        <motion.div
          layout={!prefersReducedMotion}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.button
                key={item.id}
                layout={!prefersReducedMotion}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 18, scale: 0.97 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.95 }
                }
                transition={{
                  duration: 0.32,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.04, 0.2),
                  ease: ARCHITECTURAL_EASE,
                }}
                className="group flex flex-col text-left rounded-2xl border border-outline-soft bg-surface overflow-hidden shadow-sm transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-low">
                  <SafeImage
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackLabel={item.title}
                  />
                </div>

                <div className="p-5 flex-1">
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-accent-text">
                    {item.categoryLabel}
                  </p>
                  <h2 className="mt-1 font-display font-bold text-lg text-ink leading-snug transition-colors duration-200 group-hover:text-accent-text">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* CTA */}
      <Reveal delay={0.1} className="mt-12 text-center">
        <Link
          href={galleryPageContent.ctaButtonHref}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-bold uppercase tracking-wide text-accent-ink transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#9c5d3b] hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
        >
          <span>{galleryPageContent.ctaButtonLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </Reveal>

      {/* Lightbox */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null ? (
          <motion.div
            key="gallery-page-lightbox"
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

            {filteredItems.length > 1 ? (
              <button
                type="button"
                aria-label={galleryPageContent.previousImageLabel}
                onClick={() =>
                  setSelectedIndex(
                    (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                  )
                }
                className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-all duration-200 hover:scale-105 mr-4 shrink-0"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}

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

            {filteredItems.length > 1 ? (
              <button
                type="button"
                aria-label={galleryPageContent.nextImageLabel}
                onClick={() =>
                  setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                }
                className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-all duration-200 hover:scale-105 ml-4 shrink-0"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
