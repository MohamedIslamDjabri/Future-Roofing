import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { companyInfo, contactPageContent } from "@/Constants/data";

export function ContactInfoCard() {
  return (
    <div className="rounded-2xl bg-navy text-on-navy p-6 sm:p-8 shadow-md space-y-6 transition-shadow duration-300 hover:shadow-xl">
      <div>
        <h2 className="font-display font-bold text-2xl text-on-navy">
          {contactPageContent.cardTitle}
        </h2>
        <p className="mt-1 text-sm text-navy-muted">
          {contactPageContent.cardSubtitle}
        </p>
      </div>

      <a
        href={companyInfo.phoneHref}
        className="group w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-accent-ink transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#9c5d3b] hover:shadow-lg active:scale-[0.99] font-mono tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
      >
        <Phone
          className="h-4 w-4 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
          aria-hidden="true"
        />
        <span>
          {contactPageContent.callButtonPrefix} {companyInfo.phoneDisplay}
        </span>
      </a>

      <div className="divide-y divide-white/10 text-sm">
        <div className="group py-4 flex items-start gap-3">
          <Mail
            className="h-5 w-5 text-accent-bright shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <div className="min-w-0">
            <p className="text-[11px] font-display font-semibold uppercase tracking-wider text-navy-muted">
              {contactPageContent.emailLabel}
            </p>
            <a
              href={companyInfo.emailHref}
              className="mt-0.5 block font-medium text-on-navy hover:text-accent-bright transition-colors duration-200 break-all"
            >
              {companyInfo.email}
            </a>
          </div>
        </div>

        <div className="group py-4 flex items-start gap-3">
          <MapPin
            className="h-5 w-5 text-accent-bright shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <div>
            <p className="text-[11px] font-display font-semibold uppercase tracking-wider text-navy-muted">
              {contactPageContent.locationLabel}
            </p>
            <p className="mt-0.5 font-medium text-on-navy">{companyInfo.location}</p>
          </div>
        </div>

        <div className="group pt-4 flex items-start gap-3">
          <Clock
            className="h-5 w-5 text-accent-bright shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110"
            aria-hidden="true"
          />
          <div>
            <p className="text-[11px] font-display font-semibold uppercase tracking-wider text-navy-muted">
              {contactPageContent.hoursLabel}
            </p>
            <p className="mt-0.5 font-medium text-on-navy">{companyInfo.openingHours}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
