import crypto from "node:crypto";
import { getPrismaClient, isDatabaseConfigured } from "@/lib/prisma";
import { sendLeadNotificationEmail } from "@/lib/email";
import type { ValidatedLeadInput } from "@/lib/validation";
import { quoteFormLabels } from "@/Constants/data";
import type { InquiryApiResponse } from "@/types";

const rateLimitStore = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 15;

export function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(clientKey) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(clientKey, timestamps);
    return false;
  }
  timestamps.push(now);
  rateLimitStore.set(clientKey, timestamps);
  return true;
}

export async function processLeadSubmission(
  lead: ValidatedLeadInput
): Promise<InquiryApiResponse> {
  const referenceId = `FR-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;
  const dbConfigured = isDatabaseConfigured();
  let persisted = false;
  let storedId = referenceId;

  const prisma = getPrismaClient();
  if (prisma) {
    try {
      const record = await prisma.lead.create({
        data: {
          fullName: lead.fullName,
          phone: lead.phone,
          email: lead.email,
          postcode: lead.postcode,
          service: lead.service || null,
          projectDescription: lead.projectDescription,
          preferredDetails: lead.preferredDetails || null,
          source: lead.source,
          consentAccepted: lead.consent,
          emailSent: false,
        },
      });
      persisted = true;
      storedId = `FR-${record.id.slice(-8).toUpperCase()}`;

      const emailResult = await sendLeadNotificationEmail(lead, storedId);

      if (emailResult.sent) {
        await prisma.lead.update({
          where: { id: record.id },
          data: { emailSent: true },
        });
      }

      return {
        ok: true,
        referenceId: storedId,
        emailSent: emailResult.sent,
        emailConfigured: emailResult.configured,
        persisted,
        dbConfigured,
        message: emailResult.sent
          ? quoteFormLabels.successEmailSentMessage
          : quoteFormLabels.successEmailPendingMessage,
      };
    } catch (dbError) {
      console.error("Optional Prisma persistence failed:", dbError);
    }
  }

  const emailResult = await sendLeadNotificationEmail(lead, storedId);

  return {
    ok: true,
    referenceId: storedId,
    emailSent: emailResult.sent,
    emailConfigured: emailResult.configured,
    persisted,
    dbConfigured,
    message: emailResult.sent
      ? quoteFormLabels.successEmailSentMessage
      : quoteFormLabels.successEmailPendingMessage,
  };
}
