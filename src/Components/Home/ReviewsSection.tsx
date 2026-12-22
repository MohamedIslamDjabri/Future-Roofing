import { Star, User } from "lucide-react";
import { homeSectionHeadings, testimonialPlaceholders } from "@/Constants/data";
import { Reveal, StaggerGroup, StaggerItem } from "@/Components/Layout/Reveal";

export function ReviewsSection() {
  return (
    <section id="reviews" className="bg-navy text-on-navy py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-bright mb-2">
            {homeSectionHeadings.reviewsEyebrow}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight uppercase text-balance">
            {homeSectionHeadings.reviewsTitle}
          </h2>
          <p className="mt-3 text-sm text-navy-muted">
            {homeSectionHeadings.reviewsNotice}
          </p>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialPlaceholders.map((item) => (
            <StaggerItem key={item.id} className="h-full">
              <article className="h-full rounded-2xl border border-white/10 bg-surface text-ink p-6 flex flex-col justify-between gap-6 transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-xl">
                <div className="space-y-3">
                  <div className="flex items-center gap-1 text-accent-soft" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((star) => (
                      <Star
                        key={star}
                        className="h-4 w-4 text-accent/50"
                        strokeWidth={1.75}
                      />
                    ))}
                  </div>
                  <p className="text-sm italic text-ink-muted leading-relaxed">
                    {item.message}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-surface-mid">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-low text-ink-muted shrink-0">
                    <User className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-sm text-ink">
                      {item.authorLabel}
                    </p>
                    <p className="text-xs text-ink-muted">{item.categoryLabel}</p>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
