import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Phone } from "lucide-react";
import {
  companyInfo,
  serviceAreasPageContent,
  services,
  siteMetadata,
} from "@/Constants/data";
import { PageHero } from "@/Components/Common/PageHero";
import { SafeImage } from "@/Components/Common/SafeImage";
import { CtaBanner } from "@/Components/Home/CtaBanner";
import { Reveal, StaggerGroup, StaggerItem } from "@/Components/Layout/Reveal";

export const metadata: Metadata = {
  title: siteMetadata.serviceAreas.title,
  description: siteMetadata.serviceAreas.description,
  openGraph: {
    title: siteMetadata.serviceAreas.title,
    description: siteMetadata.serviceAreas.description,
  },
};

export default function ServiceAreasPage() {
  return (
    <>
      <PageHero
        eyebrow={serviceAreasPageContent.eyebrow}
        headlineLeading={serviceAreasPageContent.headlineLeading}
        headlineAccent={serviceAreasPageContent.headlineAccent}
        description={serviceAreasPageContent.description}
        backgroundImage={serviceAreasPageContent.bannerImage}
        backgroundImageAlt={serviceAreasPageContent.bannerImageAlt}
      />

      <section className="bg-surface py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <StaggerGroup className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {serviceAreasPageContent.images.map((img) => (
              <StaggerItem key={img.src}>
                <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-outline-soft shadow-sm bg-surface-low transition-shadow duration-300 hover:shadow-md">
                  <SafeImage
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackLabel={companyInfo.location}
                  />
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal delay={0.1} className="lg:col-span-6 space-y-6">
            <div>
              <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-text mb-2">
                {serviceAreasPageContent.sectionEyebrow}
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight text-balance">
                {serviceAreasPageContent.sectionTitle}
              </h2>
              <p className="mt-3 text-base text-ink-muted leading-relaxed">
                {serviceAreasPageContent.sectionDescription}
              </p>
            </div>

            <div className="rounded-2xl border border-outline-soft bg-surface-low p-6">
              <h3 className="font-display font-bold text-base text-ink mb-4">
                {serviceAreasPageContent.availableServicesHeading}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="group inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-accent-text transition-colors duration-200"
                    >
                      <CheckCircle2
                        className="h-4 w-4 text-accent-text shrink-0 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                        {service.shortTitle}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href={serviceAreasPageContent.primaryCtaHref}
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-accent-ink transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#9c5d3b] hover:shadow-md whitespace-nowrap shrink-0"
              >
                <span>{serviceAreasPageContent.primaryCtaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={companyInfo.phoneHref}
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-outline-soft bg-surface px-6 py-3.5 text-sm font-semibold font-mono tabular-nums text-ink transition-[transform,border-color,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-navy hover:bg-surface-low hover:shadow-sm whitespace-nowrap shrink-0"
              >
                <Phone
                  className="h-4 w-4 text-accent-text transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>{companyInfo.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface-low py-12 lg:py-16 border-t border-surface-mid">
        <StaggerGroup className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <StaggerItem className="h-full">
            <div className="h-full rounded-2xl border border-outline-soft bg-surface p-6 sm:p-8 flex items-start gap-4 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-soft text-accent-text shrink-0">
                <Clock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-ink">
                  {serviceAreasPageContent.hoursHeading}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                  {serviceAreasPageContent.hoursDescription}
                </p>
              </div>
            </div>
          </StaggerItem>

          <StaggerItem className="h-full">
            <div className="h-full rounded-2xl border border-outline-soft bg-surface p-6 sm:p-8 flex flex-col justify-between gap-4 transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
              <div>
                <h3 className="font-display font-bold text-lg text-ink">
                  {serviceAreasPageContent.quotePromptHeading}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                  {serviceAreasPageContent.quotePromptText}
                </p>
              </div>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-accent-text hover:text-ink transition-colors self-start"
              >
                <span>{serviceAreasPageContent.primaryCtaLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      <CtaBanner />
    </>
  );
}
