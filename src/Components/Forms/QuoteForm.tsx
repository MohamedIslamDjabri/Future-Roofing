"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { quoteFormLabels, services } from "@/Constants/data";
import { extractFieldErrors, leadSchema } from "@/lib/validation";
import type { InquiryApiResponse } from "@/types";
import { ARCHITECTURAL_EASE } from "@/Components/Layout/motionVariants";
import { useSafeReducedMotion } from "@/Components/Layout/useSafeReducedMotion";
import { cn } from "@/lib/utils";

interface QuoteFormProps {
  defaultService?: string;
  showServiceSelect?: boolean;
  headingOverride?: string;
  compact?: boolean;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  postcode: string;
  service: string;
  projectDescription: string;
  consent: boolean;
  website: string;
}

export function QuoteForm({
  defaultService = "",
  showServiceSelect = false,
  headingOverride,
  compact = false,
}: QuoteFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: "",
    phone: "",
    email: "",
    postcode: "",
    service: defaultService,
    projectDescription: "",
    consent: false,
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<InquiryApiResponse | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const prefersReducedMotion = useSafeReducedMotion();

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (formError) setFormError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    setResult(null);

    const parsed = leadSchema.safeParse({
      ...form,
      source: "quote_form",
    });

    if (!parsed.success) {
      setFieldErrors(extractFieldErrors(parsed.error));
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as InquiryApiResponse;

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setFormError(data.message || quoteFormLabels.genericErrorMessage);
        return;
      }

      setResult(data);
    } catch {
      setFormError(quoteFormLabels.genericErrorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setForm({
      fullName: "",
      phone: "",
      email: "",
      postcode: "",
      service: defaultService,
      projectDescription: "",
      consent: false,
      website: "",
    });
    setFieldErrors({});
    setFormError(null);
    setResult(null);
  };

  if (result?.ok) {
    return (
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
        className="rounded-2xl border border-outline-soft bg-surface-low p-6 sm:p-8 space-y-4"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-on-accent-soft">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="font-display font-bold text-2xl text-ink">
          {quoteFormLabels.successTitle}
        </h3>
        {result.referenceId ? (
          <p className="font-mono text-xs text-ink-muted tabular-nums">
            Ref: {result.referenceId}
          </p>
        ) : null}
        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          {result.message}
        </p>
        <p className="text-xs text-ink-muted">{quoteFormLabels.privacyNote}</p>
        <button
          type="button"
          onClick={resetForm}
          className="inline-flex items-center justify-center rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-on-navy transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-navy-surface hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {quoteFormLabels.successResetLabel}
        </button>
      </motion.div>
    );
  }

  return (
    <div
      className={cn(
        "rounded-2xl border border-outline-soft bg-surface-low",
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      )}
    >
      <p className="font-display text-xs font-semibold uppercase tracking-widest text-accent-text mb-1.5">
        {quoteFormLabels.eyebrow}
      </p>
      <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-ink uppercase">
        {headingOverride || quoteFormLabels.heading}
      </h2>
      {!compact ? (
        <p className="mt-2 text-sm text-ink-muted leading-relaxed">
          {quoteFormLabels.subheading}
        </p>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        {/* Hidden honeypot input for basic spam protection */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website-field">Website</label>
          <input
            id="website-field"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="quote-fullName"
              className="block font-display text-xs font-semibold text-ink mb-1.5"
            >
              {quoteFormLabels.fullNameLabel} <span className="text-danger">*</span>
            </label>
            <input
              id="quote-fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              placeholder={quoteFormLabels.fullNamePlaceholder}
              value={form.fullName}
              onChange={(e) => updateField("fullName", e.target.value)}
              aria-invalid={Boolean(fieldErrors.fullName)}
              className={cn(
                "w-full rounded-xl border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors",
                fieldErrors.fullName ? "border-danger" : "border-outline-soft"
              )}
            />
            {fieldErrors.fullName ? (
              <p className="mt-1 text-xs text-danger">{fieldErrors.fullName}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="quote-phone"
              className="block font-display text-xs font-semibold text-ink mb-1.5"
            >
              {quoteFormLabels.phoneLabel} <span className="text-danger">*</span>
            </label>
            <input
              id="quote-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder={quoteFormLabels.phonePlaceholder}
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              aria-invalid={Boolean(fieldErrors.phone)}
              className={cn(
                "w-full rounded-xl border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors",
                fieldErrors.phone ? "border-danger" : "border-outline-soft"
              )}
            />
            {fieldErrors.phone ? (
              <p className="mt-1 text-xs text-danger">{fieldErrors.phone}</p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="quote-email"
              className="block font-display text-xs font-semibold text-ink mb-1.5"
            >
              {quoteFormLabels.emailLabel} <span className="text-danger">*</span>
            </label>
            <div className="relative">
              <Mail
                className="pointer-events-none h-4 w-4 text-ink-muted/70 absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="quote-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder={quoteFormLabels.emailPlaceholder}
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
                aria-invalid={Boolean(fieldErrors.email)}
                className={cn(
                  "w-full rounded-xl border bg-surface pl-10 pr-4 py-2.5 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors",
                  fieldErrors.email ? "border-danger" : "border-outline-soft"
                )}
              />
            </div>
            {fieldErrors.email ? (
              <p className="mt-1 text-xs text-danger">{fieldErrors.email}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor="quote-postcode"
              className="block font-display text-xs font-semibold text-ink mb-1.5"
            >
              {quoteFormLabels.postcodeLabel} <span className="text-danger">*</span>
            </label>
            <input
              id="quote-postcode"
              name="postcode"
              type="text"
              autoComplete="postal-code"
              placeholder={quoteFormLabels.postcodePlaceholder}
              value={form.postcode}
              onChange={(e) => updateField("postcode", e.target.value.toUpperCase())}
              aria-invalid={Boolean(fieldErrors.postcode)}
              className={cn(
                "w-full rounded-xl border bg-surface px-4 py-2.5 text-sm font-mono uppercase text-ink placeholder:font-body placeholder:normal-case placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors",
                fieldErrors.postcode ? "border-danger" : "border-outline-soft"
              )}
            />
            {fieldErrors.postcode ? (
              <p className="mt-1 text-xs text-danger">{fieldErrors.postcode}</p>
            ) : null}
          </div>
        </div>

        {showServiceSelect ? (
          <div>
            <label
              htmlFor="quote-service"
              className="block font-display text-xs font-semibold text-ink mb-1.5"
            >
              {quoteFormLabels.serviceLabel}
            </label>
            <select
              id="quote-service"
              name="service"
              value={form.service}
              onChange={(e) => updateField("service", e.target.value)}
              className="w-full rounded-xl border border-outline-soft bg-surface px-4 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors"
            >
              <option value="">{quoteFormLabels.servicePlaceholder}</option>
              {services.map((service) => (
                <option key={service.slug} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
          </div>
        ) : null}

        <div>
          <label
            htmlFor="quote-description"
            className="block font-display text-xs font-semibold text-ink mb-1.5"
          >
            {quoteFormLabels.descriptionLabel} <span className="text-danger">*</span>
          </label>
          <textarea
            id="quote-description"
            name="projectDescription"
            rows={4}
            placeholder={quoteFormLabels.descriptionPlaceholder}
            value={form.projectDescription}
            onChange={(e) => updateField("projectDescription", e.target.value)}
            aria-invalid={Boolean(fieldErrors.projectDescription)}
            className={cn(
              "w-full rounded-xl border bg-surface px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent transition-colors resize-y",
              fieldErrors.projectDescription ? "border-danger" : "border-outline-soft"
            )}
          />
          {fieldErrors.projectDescription ? (
            <p className="mt-1 text-xs text-danger">{fieldErrors.projectDescription}</p>
          ) : null}
        </div>

        <div>
          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              name="consent"
              checked={form.consent}
              onChange={(e) => updateField("consent", e.target.checked)}
              aria-invalid={Boolean(fieldErrors.consent)}
              className="mt-0.5 h-4 w-4 rounded border-outline-strong text-accent focus:ring-accent shrink-0"
            />
            <span className="text-xs text-ink-muted leading-relaxed">
              {quoteFormLabels.consentText}{" "}
              <Link
                href="/terms-and-conditions"
                className="underline text-accent-text hover:text-ink"
              >
                Terms &amp; Conditions
              </Link>
              .
            </span>
          </label>
          {fieldErrors.consent ? (
            <p className="mt-1 text-xs text-danger">{fieldErrors.consent}</p>
          ) : null}
        </div>

        <AnimatePresence>
          {formError ? (
            <motion.div
              key="quote-form-error"
              role="alert"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
              className="flex items-start gap-2.5 rounded-xl border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger-ink"
            >
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{formError}</span>
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-8 py-3 text-sm font-bold uppercase tracking-wide text-accent-ink transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-[#9c5d3b] hover:shadow-md active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
          >
            <span>
              {submitting ? quoteFormLabels.submittingLabel : quoteFormLabels.submitLabel}
            </span>
            <Send
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
          <p className="text-xs text-ink-muted leading-snug">
            {quoteFormLabels.privacyNote}
          </p>
        </div>
      </form>
    </div>
  );
}
