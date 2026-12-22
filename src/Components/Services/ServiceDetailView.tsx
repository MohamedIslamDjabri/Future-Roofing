import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";
import {
  companyInfo,
  services,
  servicesPageContent,
} from "@/Constants/data";
import type { ServiceItem } from "@/types";
import { SafeImage } from "@/Components/Common/SafeImage";
import { PageHero } from "@/Components/Common/PageHero";
import { FaqAccordion } from "@/Components/Common/FaqAccordion";
import { QuoteForm } from "@/Components/Forms/QuoteForm";
import { Reveal, StaggerGroup, StaggerItem } from "@/Components/Layout/Reveal";

interface ServiceDetailViewProps {
  service: ServiceItem;
}

export function ServiceDetailView({ service }: ServiceDetailViewProps) {
  const relatedServices = services.filter((s) => s.slug !== service.slug);

  return (
    <div>
      <PageHero
        eyebrow={service.eyebrow}
        headlineLeading={service.title}
        description={service.detailHeroIntro}
        backgroundImage={service.image}
        backgroundImageAlt={service.imageAlt}
      />

      <section className="bg-surface py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="mb-8" y={10}>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-accent-text hover:text-ink transition-colors"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>{servicesPageContent.detailBackLabel}</span>
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <Reveal className="lg:col-span-6">
              <div className="group relative h-72 sm:h-96 lg:h-full lg:min-h-[380px] w-full overflow-hidden rounded-2xl border border-outline-soft shadow-sm bg-surface-low transition-shadow duration-300 hover:shadow-md">
                <SafeImage
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  fallbackLabel={service.title}
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-base sm:text-lg text-ink-muted leading-relaxed">
                {service.fullDescription}
              </p>

              <ul className="space-y-3">
                {service.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink">
                    <CheckCircle2
                      className="h-5 w-5 text-accent-text shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#service-quote"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-accent-ink transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#9c5d3b] hover:shadow-md whitespace-nowrap shrink-0"
                >
                  <span>{servicesPageContent.primaryCtaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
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
                <a
                  href={companyInfo.emailHref}
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-accent-text transition-colors"
                >
                  <Mail
                    className="h-4 w-4 text-accent-text transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{companyInfo.email}</span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-surface-low py-14 lg:py-20 border-y border-surface-mid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal className="max-w-2xl mb-10">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink tracking-tight">
              {service.approachHeading}
            </h2>
            <p className="mt-2.5 text-base text-ink-muted leading-relaxed">
              {service.approachIntro}
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {service.approachSteps.map((step, index) => (
              <StaggerItem key={step.title} className="h-full">
                <article className="h-full rounded-2xl border border-outline-soft bg-surface p-6 shadow-sm transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
                  <span className="font-mono text-xs font-semibold text-accent-text tabular-nums">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 font-display font-bold text-lg text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {step.description}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-6 h-full">
            <div className="h-full rounded-2xl border border-outline-soft bg-surface-low p-6 sm:p-8 transition-shadow duration-300 hover:shadow-sm">
              <h2 className="font-display font-bold text-2xl text-ink">
                {service.whenToCallHeading}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.whenToCallItems.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-ink-muted">
                    <CheckCircle2
                      className="h-5 w-5 text-accent-text shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 h-full">
            <div className="h-full rounded-2xl border border-outline-soft bg-navy text-on-navy p-6 sm:p-8 transition-shadow duration-300 hover:shadow-md">
              <h2 className="font-display font-bold text-2xl text-on-navy">
                {service.materialsHeading}
              </h2>
              <p className="mt-2 text-sm text-navy-muted leading-relaxed">
                {service.materialsNote}
              </p>
              <ul className="mt-5 space-y-3">
                {service.materialsList.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-on-navy-surface">
                    <CheckCircle2
                      className="h-5 w-5 text-accent-bright shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="service-quote" className="bg-surface-low py-14 lg:py-20 border-y border-surface-mid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-7">
            <QuoteForm
              defaultService={service.title}
              showServiceSelect
              headingOverride={servicesPageContent.quoteSectionTitle}
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-text mb-1.5">
              {service.shortTitle}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-ink mb-5">
              {servicesPageContent.serviceFaqsHeading}
            </h2>
            <FaqAccordion items={service.faqs} defaultOpenIndex={0} />
          </Reveal>
        </div>
      </section>

      <section className="bg-surface py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <h2 className="font-display font-bold text-2xl text-ink mb-6">
              {servicesPageContent.relatedHeading}
            </h2>
          </Reveal>
          <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <StaggerItem key={rel.slug}>
                <Link
                  href={`/services/${rel.slug}`}
                  className="group block rounded-2xl border border-outline-soft bg-surface overflow-hidden transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-accent/60 hover:shadow-lg"
                >
                  <div className="relative aspect-[16/10] w-full bg-surface-low overflow-hidden">
                    <SafeImage
                      src={rel.image}
                      alt={rel.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      fallbackLabel={rel.shortTitle}
                    />
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono text-accent-text">{rel.eyebrow}</p>
                      <h3 className="font-display font-bold text-base text-ink mt-1 transition-colors duration-200 group-hover:text-accent-text">
                        {rel.shortTitle}
                      </h3>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-accent-text shrink-0 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
    </div>
  );
}
