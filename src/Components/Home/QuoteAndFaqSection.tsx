import { faqs, homeSectionHeadings } from "@/Constants/data";
import { QuoteForm } from "@/Components/Forms/QuoteForm";
import { FaqAccordion } from "@/Components/Common/FaqAccordion";
import { Reveal } from "@/Components/Layout/Reveal";

export function QuoteAndFaqSection() {
  return (
    <section className="bg-surface py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-7">
            <QuoteForm />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-text mb-1.5">
              {homeSectionHeadings.faqEyebrow}
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink mb-6">
              {homeSectionHeadings.faqTitle}
            </h2>
            <FaqAccordion items={faqs} defaultOpenIndex={0} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
