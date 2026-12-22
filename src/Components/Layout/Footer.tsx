import Link from "next/link";
import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { companyInfo, footerContent, services } from "@/Constants/data";
import { SafeImage } from "@/Components/Common/SafeImage";
import { Reveal } from "@/Components/Layout/Reveal";

function SocialIcon({ type }: { type: "globe" | "phone" | "mail" }) {
  switch (type) {
    case "phone":
      return <Phone className="h-4 w-4" aria-hidden="true" />;
    case "mail":
      return <Mail className="h-4 w-4" aria-hidden="true" />;
    default:
      return <Globe className="h-4 w-4" aria-hidden="true" />;
  }
}

export function Footer() {
  return (
    <footer className="bg-navy text-on-navy border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-3 space-y-4">
              <Link
                href="/"
                className="group inline-flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-white/15 bg-navy-surface transition-transform duration-200 group-hover:scale-105">
                  <SafeImage
                    src={companyInfo.logoSrc}
                    alt={companyInfo.logoAlt}
                    fill
                    sizes="48px"
                    className="object-cover"
                    fallbackLabel={companyInfo.shortName}
                  />
                </div>
                <div>
                  <p className="font-display font-bold text-lg text-on-navy leading-tight group-hover:text-accent-bright transition-colors">
                    {companyInfo.name}
                  </p>
                  <p className="text-xs font-medium text-accent-bright">
                    {companyInfo.tagline}
                  </p>
                </div>
              </Link>

              <p className="text-sm text-navy-muted leading-relaxed">
                {companyInfo.footerSummary}
              </p>

              <div className="flex items-center gap-2.5 pt-1">
                {footerContent.socialLinks.map((item) => {
                  const isExternalScheme =
                    item.href.startsWith("tel:") || item.href.startsWith("mailto:");
                  if (isExternalScheme) {
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        aria-label={item.label}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-surface text-on-navy hover:bg-accent hover:text-accent-ink hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
                      >
                        <SocialIcon type={item.icon} />
                      </a>
                    );
                  }
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      aria-label={item.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-surface text-on-navy hover:bg-accent hover:text-accent-ink hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
                    >
                      <SocialIcon type={item.icon} />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-display font-bold text-sm text-on-navy tracking-wide">
                {footerContent.quickMenuHeading}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {footerContent.quickMenuLinks.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="inline-block text-navy-muted hover:text-accent-bright hover:translate-x-1 transition-all duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-display font-bold text-sm text-on-navy tracking-wide">
                {footerContent.servicesHeading}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-block text-navy-muted hover:text-accent-bright hover:translate-x-1 transition-all duration-200"
                    >
                      {service.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <h3 className="font-display font-bold text-sm text-on-navy tracking-wide">
                {footerContent.serviceAreasHeading}
              </h3>
              <ul className="space-y-2.5 text-sm">
                {footerContent.serviceAreas.map((area) => (
                  <li key={area.label}>
                    <Link
                      href={area.href}
                      className="inline-block text-navy-muted hover:text-accent-bright hover:translate-x-1 transition-all duration-200"
                    >
                      {area.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-4">
              <h3 className="font-display font-bold text-sm text-on-navy tracking-wide">
                {footerContent.contactHeading}
              </h3>
              <ul className="space-y-3 text-sm text-navy-muted">
                <li>
                  <a
                    href={companyInfo.phoneHref}
                    className="group inline-flex items-start gap-2.5 hover:text-on-navy transition-colors"
                  >
                    <Phone
                      className="h-4 w-4 text-accent-bright shrink-0 mt-0.5 transition-transform duration-200 group-hover:-rotate-12"
                      aria-hidden="true"
                    />
                    <span className="font-mono tabular-nums">{companyInfo.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={companyInfo.emailHref}
                    className="group inline-flex items-start gap-2.5 hover:text-on-navy transition-colors break-all"
                  >
                    <Mail
                      className="h-4 w-4 text-accent-bright shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>{companyInfo.email}</span>
                  </a>
                </li>
                <li className="inline-flex items-start gap-2.5">
                  <MapPin
                    className="h-4 w-4 text-accent-bright shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{companyInfo.location}</span>
                </li>
                <li className="inline-flex items-start gap-2.5">
                  <Clock
                    className="h-4 w-4 text-accent-bright shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    {footerContent.hoursPrefix} {companyInfo.openingHours}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-navy-muted">
          <p>{companyInfo.copyrightText}</p>
          <div className="flex items-center gap-3">
            <Link
              href={footerContent.legalLinks[0].href}
              className="hover:text-on-navy transition-colors"
            >
              {footerContent.legalLinks[0].label}
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link
              href={footerContent.legalLinks[1].href}
              className="hover:text-on-navy transition-colors"
            >
              {footerContent.legalLinks[1].label}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
