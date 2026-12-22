import { z } from "zod";
import { quoteFormLabels } from "@/Constants/data";

const ukPostcodeRegex = /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;
const phoneRegex = /^[+\d][\d\s().-]{7,20}$/;

export const leadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, quoteFormLabels.validationMessages.fullNameRequired)
    .max(120, "Full name must be under 120 characters."),
  phone: z
    .string()
    .trim()
    .min(1, quoteFormLabels.validationMessages.phoneRequired)
    .regex(phoneRegex, quoteFormLabels.validationMessages.phoneInvalid),
  email: z
    .string()
    .trim()
    .min(1, quoteFormLabels.validationMessages.emailRequired)
    .email(quoteFormLabels.validationMessages.emailInvalid)
    .max(200, "Email address is too long."),
  postcode: z
    .string()
    .trim()
    .min(1, quoteFormLabels.validationMessages.postcodeRequired)
    .regex(ukPostcodeRegex, quoteFormLabels.validationMessages.postcodeInvalid)
    .transform((val) => val.toUpperCase()),
  service: z.string().trim().max(120).optional().default(""),
  projectDescription: z
    .string()
    .trim()
    .min(10, quoteFormLabels.validationMessages.descriptionRequired)
    .max(2500, "Project description must be under 2,500 characters."),
  preferredDetails: z.string().trim().max(400).optional().default(""),
  consent: z.boolean().refine((val) => val === true, {
    message: quoteFormLabels.validationMessages.consentRequired,
  }),
  source: z.enum(["quote_form", "ai_chat", "ai_voice"]).optional().default("quote_form"),
  website: z.string().optional().default(""),
});

export type ValidatedLeadInput = z.infer<typeof leadSchema>;

export function extractFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
