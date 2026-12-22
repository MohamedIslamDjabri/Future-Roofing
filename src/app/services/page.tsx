import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import {
  companyInfo,
  services,
  servicesPageContent,
  siteMetadata,
} from "@/Constants/data";
import { PageHero } from "@/Components/Common/PageHero";
import { SafeImage } from "@/Components/Common/SafeImage";
import { CtaBanner } from "@/Components/Home/CtaBanner";
import { Reveal } from "@/Components/Layout/Reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: siteMetadata.services.title,
  description: siteMetadata.services.description,
  openGraph: {
    title: siteMetadata.services.title,
    description: siteMetadata.services.description,
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow={servicesPageContent.eyebrow}
        headlineLeading={servicesPageContent.headlineLeading}
        headlineAccent={servicesPageContent.headlineAccent}
        description={servicesPageContent.description}
        backgroundImage={servicesPageContent.bannerImage}
        backgroundImageAlt={servicesPageContent.bannerImageAlt}
      />

      <section className="bg-surface py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-16 lg:space-y-24">
          {services.map((service, index) => {
            const imageFirst = index % 2 === 0;
            return (
              <article
                key={service.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
              >
                <Reveal
                  delay={0.04}
                  className={cn(
                    "lg:col-span-6",
                    imageFirst ? "lg:order-1" : "lg:order-2"
                  )}
                >
                  <Link
                    href={`/services/${service.slug}`}
                    className="group relative block h-72 sm:h-96 lg:h-full lg:min-h-[360px] w-full overflow-hidden rounded-2xl border border-outline-soft shadow-sm bg-surface-low transition-shadow duration-300 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      fallbackLabel={service.title}
                    />
                  </Link>
                </Reveal>

                <Reveal
                  delay={0.1}
                  className={cn(
                    "lg:col-span-6 flex flex-col justify-center space-y-5",
                    imageFirst ? "lg:order-2" : "lg:order-1"
                  )}
                >
                  <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-text">
                    {service.eyebrow}
                  </p>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-ink tracking-tight">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-accent-text transition-colors duration-200"
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p className="text-base text-ink-muted leading-relaxed">
                    {service.fullDescription}
                  </p>

                  <ul className="space-y-2.5 pt-1">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-ink"
                      >
                        <CheckCircle2
                          className="h-5 w-5 text-accent-text shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold uppercase tracking-wide text-accent-ink transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#9c5d3b] hover:shadow-md whitespace-nowrap shrink-0"
                    >
                      <span>{servicesPageContent.detailViewLabel}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>

                    {service.secondaryContactType === "phone" ? (
                      <a
                        href={companyInfo.phoneHref}
                        className="group inline-flex items-center gap-2 text-sm font-semibold font-mono tabular-nums text-ink hover:text-accent-text transition-colors whitespace-nowrap"
                      >
                        <Phone
                          className="h-4 w-4 text-accent-text transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span>{companyInfo.phoneDisplay}</span>
                      </a>
                    ) : (
                      <a
                        href={companyInfo.emailHref}
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent-text transition-colors break-all"
                      >
                        <Mail
                          className="h-4 w-4 text-accent-text shrink-0 transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span>{companyInfo.email}</span>
                      </a>
                    )}
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
