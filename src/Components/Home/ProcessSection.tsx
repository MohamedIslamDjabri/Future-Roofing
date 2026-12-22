"use client";

import { ClipboardList, FileText, Home, PhoneCall } from "lucide-react";
import { motion } from "motion/react";
import { homeSectionHeadings, processSteps } from "@/Constants/data";
import { Reveal, StaggerGroup, StaggerItem } from "@/Components/Layout/Reveal";
import { ARCHITECTURAL_EASE, VIEWPORT_ONCE } from "@/Components/Layout/motionVariants";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";

function StepIcon({ icon }: { icon: "phone" | "clipboard" | "fileText" | "home" }) {
  switch (icon) {
    case "phone":
      return <PhoneCall className="h-5 w-5 text-accent-text" aria-hidden="true" />;
    case "clipboard":
      return <ClipboardList className="h-5 w-5 text-accent-text" aria-hidden="true" />;
    case "fileText":
      return <FileText className="h-5 w-5 text-accent-text" aria-hidden="true" />;
    default:
      return <Home className="h-5 w-5 text-accent-text" aria-hidden="true" />;
  }
}

export function ProcessSection() {
  const prefersReducedMotion = useSafeReducedMotion();

  return (
    <section className="bg-surface-low py-16 lg:py-20 border-y border-surface-mid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-text mb-2">
            {homeSectionHeadings.processEyebrow}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink uppercase text-balance">
            {homeSectionHeadings.processTitle}
          </h2>
        </Reveal>

        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block pointer-events-none absolute top-[46px] left-[12.5%] right-[12.5%] h-0.5 bg-outline-soft/70 overflow-hidden rounded-full"
          >
            {prefersReducedMotion ? (
              <div className="h-full w-full bg-accent/70" />
            ) : (
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.9, delay: 0.15, ease: ARCHITECTURAL_EASE }}
                className="h-full w-full origin-left bg-gradient-to-r from-accent via-accent-bright to-accent"
              />
            )}
          </div>

          <StaggerGroup className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <StaggerItem key={step.number} className="h-full">
                <article className="group h-full rounded-2xl border border-outline-soft bg-surface p-6 shadow-sm flex flex-col transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft transition-transform duration-300 group-hover:scale-105">
                      <StepIcon icon={step.icon} />
                    </div>
                    <span className="font-mono text-sm font-semibold text-accent-text tabular-nums transition-colors duration-200 group-hover:text-ink">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-ink leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                    {step.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
