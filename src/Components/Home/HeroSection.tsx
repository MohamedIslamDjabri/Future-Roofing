"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Award, MapPin, ShieldCheck, Wrench } from "lucide-react";
import { heroContent } from "@/Constants/data";
import { SafeImage } from "@/Components/Common/SafeImage";
import { AssistantPanel } from "@/Components/AI/AssistantPanel";
import { AnimatedCounter, ParallaxBackdrop } from "@/Components/Layout/Reveal";
import { ARCHITECTURAL_EASE } from "@/Components/Layout/motionVariants";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";

function TrustIcon({ icon }: { icon: "award" | "mapPin" | "wrench" }) {
  switch (icon) {
    case "award":
      return <Award className="h-5 w-5 text-accent-bright shrink-0" aria-hidden="true" />;
    case "mapPin":
      return <MapPin className="h-5 w-5 text-accent-bright shrink-0" aria-hidden="true" />;
    default:
      return <Wrench className="h-5 w-5 text-accent-bright shrink-0" aria-hidden="true" />;
  }
}

export function HeroSection() {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section className="relative overflow-hidden bg-navy-surface text-on-navy">
      <ParallaxBackdrop className="absolute inset-0 pointer-events-none" distance={36}>
        <div className="relative h-full w-full animate-hero-zoom">
          <SafeImage
            src={heroContent.backgroundImage}
            alt={heroContent.backgroundImageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </ParallaxBackdrop>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-surface/95 via-navy/85 to-navy-surface/65 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: ARCHITECTURAL_EASE }}
              className="inline-flex items-center gap-2 text-xs font-display font-semibold uppercase tracking-widest text-accent-bright"
            >
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{heroContent.eyebrow}</span>
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: ARCHITECTURAL_EASE }}
              className="font-display font-bold text-4xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-tight uppercase text-balance"
            >
              {heroContent.headlineLeading}{" "}
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: ARCHITECTURAL_EASE }}
                className="inline-block text-accent-bright"
              >
                {heroContent.headlineAccent}
              </motion.span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: ARCHITECTURAL_EASE }}
              className="max-w-xl text-base sm:text-lg text-navy-muted leading-relaxed"
            >
              {heroContent.subheading}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3, ease: ARCHITECTURAL_EASE }}
              className="flex flex-wrap items-center gap-3.5 pt-1"
            >
              <Link
                href={heroContent.primaryCtaHref}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-accent-ink hover:bg-[#9c5d3b] hover:shadow-lg transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
              >
                <span>{heroContent.primaryCtaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href={heroContent.secondaryCtaHref}
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-navy-surface/80 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-on-navy hover:bg-navy hover:border-white/45 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
              >
                {heroContent.secondaryCtaLabel}
              </Link>
            </motion.div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.4, ease: ARCHITECTURAL_EASE }}
              className="pt-5 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3"
            >
              {heroContent.trustPoints.map((point, index) => (
                <motion.div
                  key={point.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.44 + index * 0.08,
                    ease: ARCHITECTURAL_EASE,
                  }}
                  className="group inline-flex items-center gap-2.5 text-sm font-medium text-on-navy-surface"
                >
                  <span className="transition-transform duration-200 group-hover:scale-110">
                    <TrustIcon icon={point.icon} />
                  </span>
                  <span>
                    {point.label.startsWith("10+") ? (
                      <>
                        <AnimatedCounter target={10} suffix="+" className="tabular-nums" />
                        {point.label.slice(3)}
                      </>
                    ) : (
                      point.label
                    )}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.25, ease: ARCHITECTURAL_EASE }}
            className="lg:col-span-5 w-full max-w-md lg:max-w-none mx-auto"
          >
            <AssistantPanel variant="hero" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
