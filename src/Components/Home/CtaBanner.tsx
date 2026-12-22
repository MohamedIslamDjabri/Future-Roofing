import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeSectionHeadings } from "@/Constants/data";
import { SafeImage } from "@/Components/Common/SafeImage";
import { ParallaxBackdrop, Reveal } from "@/Components/Layout/Reveal";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-navy-surface text-on-navy">
      <ParallaxBackdrop distance={30} className="absolute inset-0 overflow-hidden">
        <SafeImage
          src={homeSectionHeadings.ctaBannerImage}
          alt={homeSectionHeadings.ctaBannerImageAlt}
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
      </ParallaxBackdrop>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-surface/95 via-navy/85 to-navy-surface/90"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-16 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <Reveal className="max-w-xl">
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight uppercase">
            {homeSectionHeadings.ctaBannerTitle}
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-navy-muted leading-relaxed">
            {homeSectionHeadings.ctaBannerText}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="self-start md:self-auto shrink-0">
          <Link
            href={homeSectionHeadings.ctaBannerButtonHref}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-accent-ink transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-[#9c5d3b] hover:shadow-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
          >
            <span>{homeSectionHeadings.ctaBannerButtonLabel}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
