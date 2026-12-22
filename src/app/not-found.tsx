import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFoundContent } from "@/Constants/data";

export default function NotFound() {
  return (
    <section className="bg-surface py-24 px-4 sm:px-6 text-center">
      <div className="max-w-xl mx-auto space-y-5">
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-accent-text">
          {notFoundContent.eyebrow}
        </p>
        <h1 className="font-display font-bold text-4xl text-ink tracking-tight">
          {notFoundContent.title}
        </h1>
        <p className="text-base text-ink-muted leading-relaxed">
          {notFoundContent.description}
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-bold uppercase tracking-wide text-accent-ink hover:bg-[#9c5d3b] transition-colors"
          >
            <span>{notFoundContent.homeCtaLabel}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center justify-center rounded-full border border-outline-soft bg-surface-low px-6 py-3 text-sm font-semibold text-ink hover:bg-surface-high transition-colors"
          >
            {notFoundContent.servicesCtaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
