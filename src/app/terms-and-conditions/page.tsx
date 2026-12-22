import type { Metadata } from "next";
import { siteMetadata, termsContent } from "@/Constants/data";
import { PageHero } from "@/Components/Common/PageHero";
import { Reveal } from "@/Components/Layout/Reveal";

export const metadata: Metadata = {
  title: siteMetadata.terms.title,
  description: siteMetadata.terms.description,
  openGraph: {
    title: siteMetadata.terms.title,
    description: siteMetadata.terms.description,
  },
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow={termsContent.eyebrow}
        headlineLeading={termsContent.title}
        description={termsContent.lastUpdatedLabel}
      />

      <section className="bg-surface py-12 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
          {termsContent.sections.map((section, idx) => (
            <Reveal key={section.heading} delay={Math.min(idx * 0.04, 0.2)} y={14}>
              <article className="space-y-3">
                <h2 className="font-display font-bold text-2xl text-ink">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base text-ink-muted leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.reviewNote ? (
                  <div className="rounded-xl border border-accent/30 bg-accent-soft px-4 py-3 text-sm text-on-accent-soft">
                    {section.reviewNote}
                  </div>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
