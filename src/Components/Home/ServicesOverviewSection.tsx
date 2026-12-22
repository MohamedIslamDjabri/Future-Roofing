import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeSectionHeadings, services } from "@/Constants/data";
import { SafeImage } from "@/Components/Common/SafeImage";
import { Reveal, StaggerGroup, StaggerItem } from "@/Components/Layout/Reveal";

export function ServicesOverviewSection() {
  return (
    <section className="bg-surface py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-text mb-2">
            {homeSectionHeadings.servicesEyebrow}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink uppercase text-balance">
            {homeSectionHeadings.servicesTitle}
          </h2>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <StaggerItem key={service.slug} className="h-full">
              <Link
                href={`/services/${service.slug}`}
                className="group flex flex-col h-full rounded-2xl border border-outline-soft bg-surface overflow-hidden shadow-sm transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-lg hover:border-accent/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-low">
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    fallbackLabel={service.shortTitle}
                  />
                </div>

                <div className="flex flex-col flex-1 p-5">
                  <h3 className="font-display font-bold text-lg text-ink leading-snug transition-colors duration-200 group-hover:text-accent-text">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-ink-muted leading-relaxed flex-1">
                    {service.shortDescription}
                  </p>
                  <div className="mt-5 pt-4 border-t border-surface-mid flex items-center gap-1.5 text-sm font-semibold text-accent-text group-hover:text-ink transition-colors duration-200">
                    <span>{homeSectionHeadings.servicesLinkLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
