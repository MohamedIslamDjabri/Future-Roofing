"use client";

import { motion } from "motion/react";
import { SafeImage } from "@/Components/Common/SafeImage";
import { ParallaxBackdrop } from "@/Components/Layout/Reveal";
import { ARCHITECTURAL_EASE } from "@/Components/Layout/motionVariants";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";

interface PageHeroProps {
  eyebrow: string;
  headlineLeading: string;
  headlineAccent?: string;
  description: string;
  backgroundImage?: string;
  backgroundImageAlt?: string;
}

export function PageHero({
  eyebrow,
  headlineLeading,
  headlineAccent,
  description,
  backgroundImage,
  backgroundImageAlt,
}: PageHeroProps) {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section className="relative overflow-hidden bg-navy text-on-navy">
      {backgroundImage ? (
        <>
          <ParallaxBackdrop className="absolute inset-0 pointer-events-none" distance={28}>
            <div className="relative h-full w-full animate-hero-zoom">
              <SafeImage
                src={backgroundImage}
                alt={backgroundImageAlt || headlineLeading}
                fill
                priority
                sizes="100vw"
                className="object-cover opacity-30"
              />
            </div>
          </ParallaxBackdrop>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-navy-surface/95 via-navy/85 to-navy/70 pointer-events-none"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-navy-surface/80 via-navy to-navy pointer-events-none"
        />
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, ease: ARCHITECTURAL_EASE }}
          className="font-display text-xs font-semibold uppercase tracking-widest text-accent-bright mb-3"
        >
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: ARCHITECTURAL_EASE }}
          className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight leading-tight uppercase text-balance"
        >
          {headlineLeading}{" "}
          {headlineAccent ? (
            <span className="text-accent-bright">{headlineAccent}</span>
          ) : null}
        </motion.h1>
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.16, ease: ARCHITECTURAL_EASE }}
          className="mt-4 max-w-2xl text-base sm:text-lg text-navy-muted leading-relaxed"
        >
          {description}
        </motion.p>
      </div>
    </section>
  );
}
