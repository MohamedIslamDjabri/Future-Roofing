import { Building2, Clock, Gem, History, ReceiptText, ThumbsUp } from "lucide-react";
import { homeSectionHeadings, qualityCommitments, whyChooseCards } from "@/Constants/data";
import {
  AnimatedCounter,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/Components/Layout/Reveal";

function CardIcon({ icon }: { icon: "history" | "mapPin" | "thumbsUp" }) {
  switch (icon) {
    case "history":
      return <History className="h-5 w-5 text-accent-text" aria-hidden="true" />;
    case "mapPin":
      return <Building2 className="h-5 w-5 text-accent-text" aria-hidden="true" />;
    default:
      return <ThumbsUp className="h-5 w-5 text-accent-text" aria-hidden="true" />;
  }
}

function CommitmentIcon({ icon }: { icon: "gem" | "receipt" | "clock" }) {
  switch (icon) {
    case "gem":
      return <Gem className="h-5 w-5 text-on-navy" aria-hidden="true" />;
    case "receipt":
      return <ReceiptText className="h-5 w-5 text-on-navy" aria-hidden="true" />;
    default:
      return <Clock className="h-5 w-5 text-on-navy" aria-hidden="true" />;
  }
}

function renderCardTitle(title: string) {
  const match = title.match(/^(\d+)(\+?)(.*)$/);
  if (!match) return title;
  const numeric = Number(match[1]);
  const suffix = match[2] ?? "";
  const rest = match[3] ?? "";
  return (
    <>
      <AnimatedCounter target={numeric} suffix={suffix} className="tabular-nums" />
      {rest}
    </>
  );
}

export function WhyChooseUsSection() {
  return (
    <section className="bg-surface-low py-16 lg:py-20 border-t border-surface-mid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-text mb-2">
            {homeSectionHeadings.whyEyebrow}
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-ink uppercase text-balance">
            {homeSectionHeadings.whyTitle}
          </h2>
        </Reveal>

        <StaggerGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {whyChooseCards.map((card) => (
            <StaggerItem key={card.title} className="h-full">
              <article className="group h-full rounded-2xl border border-outline-soft bg-surface p-6 shadow-sm flex flex-col transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1 hover:shadow-md hover:border-accent/40">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="font-mono text-xs font-semibold text-accent-text">
                    {card.indexLabel}
                  </span>
                  <div className="transition-transform duration-300 group-hover:scale-110">
                    <CardIcon icon={card.icon} />
                  </div>
                </div>
                <h3 className="font-display font-bold text-xl text-ink leading-snug">
                  {renderCardTitle(card.title)}
                </h3>
                <p className="mt-2.5 text-sm text-ink-muted leading-relaxed">
                  {card.description}
                </p>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <StaggerGroup
          delay={0.12}
          className="mt-12 pt-10 border-t border-outline-soft/70 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {qualityCommitments.map((item) => (
            <StaggerItem key={item.title}>
              <div className="group flex items-start gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy shrink-0 mt-0.5 transition-[transform,background-color,box-shadow] duration-300 group-hover:scale-105 group-hover:bg-accent group-hover:shadow-md">
                  <CommitmentIcon icon={item.icon} />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
