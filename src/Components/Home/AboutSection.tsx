import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { aboutContent, homeSectionHeadings } from "@/Constants/data";
import { SafeImage } from "@/Components/Common/SafeImage";
import { Reveal } from "@/Components/Layout/Reveal";

export function AboutSection() {
  return (
    <section className="bg-surface py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <Reveal className="lg:col-span-6">
            <div className="group relative h-72 sm:h-96 lg:h-full lg:min-h-[420px] w-full overflow-hidden rounded-2xl border border-outline-soft shadow-sm bg-surface-low transition-shadow duration-300 hover:shadow-md">
              <SafeImage
                src={aboutContent.image}
                alt={aboutContent.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                fallbackLabel={homeSectionHeadings.aboutTitle}
              />
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 flex flex-col justify-center">
            <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-text mb-2">
              {homeSectionHeadings.aboutEyebrow}
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink uppercase text-balance">
              {homeSectionHeadings.aboutTitle}
            </h2>

            <div className="mt-5 space-y-4 text-base text-ink-muted leading-relaxed">
              {aboutContent.paragraphs.map((paragraph, idx) => (
                <Reveal key={paragraph} delay={0.1 + idx * 0.06} y={14}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-7">
              <Link
                href={homeSectionHeadings.aboutCtaHref}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-accent-ink transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#9c5d3b] hover:shadow-md whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                <span>{homeSectionHeadings.aboutCtaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
