import { Resend } from "resend";
import { companyInfo } from "@/Constants/data";
import type { ValidatedLeadInput } from "@/lib/validation";
import { escapeHtml } from "@/lib/validation";

export interface EmailSendResult {
  configured: boolean;
  sent: boolean;
  id?: string;
  error?: string;
}

export function isResendConfigured(): boolean {
  const key = process.env.RESEND_API_KEY?.trim();
  return Boolean(key && key !== "MY_RESEND_API_KEY");
}

function getSourceLabel(source: ValidatedLeadInput["source"]): string {
  switch (source) {
    case "ai_chat":
      return "Website AI Chat Assistant";
    case "ai_voice":
      return "Website AI Voice Assistant";
    default:
      return "Website Quote Form";
  }
}

export async function sendLeadNotificationEmail(
  lead: ValidatedLeadInput,
  referenceId: string
): Promise<EmailSendResult> {
  if (!isResendConfigured()) {
    return {
      configured: false,
      sent: false,
      error: "RESEND_API_KEY is not configured.",
    };
  }

  const recipient = process.env.LEAD_NOTIFICATION_EMAIL?.trim() || companyInfo.email;
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    `${companyInfo.name} Website <onboarding@resend.dev>`;

  const resend = new Resend(process.env.RESEND_API_KEY);
  const sourceLabel = getSourceLabel(lead.source);

  const safe = {
    referenceId: escapeHtml(referenceId),
    fullName: escapeHtml(lead.fullName),
    phone: escapeHtml(lead.phone),
    email: escapeHtml(lead.email),
    postcode: escapeHtml(lead.postcode),
    service: escapeHtml(lead.service || "Not specified"),
    description: escapeHtml(lead.projectDescription).replaceAll("\n", "<br />"),
    preferredDetails: escapeHtml(lead.preferredDetails || "None provided"),
    sourceLabel: escapeHtml(sourceLabel),
    consent: lead.consent ? "Yes (Terms & SMS/contact consent accepted)" : "No",
  };

  const textBody = [
    `New Roofing Enquiry — ${companyInfo.name}`,
    `Reference: ${referenceId}`,
    `Source: ${sourceLabel}`,
    ``,
    `Customer Name: ${lead.fullName}`,
    `Phone: ${lead.phone}`,
    `Email: ${lead.email}`,
    `Postcode: ${lead.postcode}`,
    `Service Required: ${lead.service || "Not specified"}`,
    `Preferred Inspection Details: ${lead.preferredDetails || "None provided"}`,
    `Consent Accepted: ${lead.consent ? "Yes" : "No"}`,
    ``,
    `Project Description:`,
    lead.projectDescription,
    ``,
    `Note: No inspection appointment has been automatically confirmed. Please follow up directly.`,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #1B1B1D; max-width: 600px; margin: 0 auto; border: 1px solid #C5C6CD; border-radius: 12px; overflow: hidden;">
      <div style="background-color: #2F3039; color: #FFFFFF; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">New Roofing Enquiry — ${escapeHtml(companyInfo.name)}</h2>
        <p style="margin: 6px 0 0; color: #FFB691; font-size: 13px;">Reference: ${safe.referenceId} · ${safe.sourceLabel}</p>
      </div>
      <div style="padding: 24px; background-color: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #45474C; width: 170px;"><strong>Full Name</strong></td><td style="padding: 8px 0;">${safe.fullName}</td></tr>
          <tr><td style="padding: 8px 0; color: #45474C;"><strong>Phone</strong></td><td style="padding: 8px 0;"><a href="tel:${encodeURIComponent(lead.phone)}" style="color: #8B4F2E;">${safe.phone}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #45474C;"><strong>Email</strong></td><td style="padding: 8px 0;"><a href="mailto:${encodeURIComponent(lead.email)}" style="color: #8B4F2E;">${safe.email}</a></td></tr>
          <tr><td style="padding: 8px 0; color: #45474C;"><strong>Postcode</strong></td><td style="padding: 8px 0;">${safe.postcode}</td></tr>
          <tr><td style="padding: 8px 0; color: #45474C;"><strong>Service</strong></td><td style="padding: 8px 0;">${safe.service}</td></tr>
          <tr><td style="padding: 8px 0; color: #45474C;"><strong>Preferred Details</strong></td><td style="padding: 8px 0;">${safe.preferredDetails}</td></tr>
          <tr><td style="padding: 8px 0; color: #45474C;"><strong>Consent</strong></td><td style="padding: 8px 0;">${safe.consent}</td></tr>
        </table>
        <div style="margin-top: 20px; padding: 16px; background-color: #F6F3F5; border-radius: 8px;">
          <p style="margin: 0 0 8px; font-weight: 700; color: #2F3039; font-size: 13px;">Project Description</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.6;">${safe.description}</p>
        </div>
        <p style="margin: 20px 0 0; font-size: 12px; color: #45474C;">
          Reminder: No inspection appointment was confirmed automatically. Please contact the customer to confirm a time.
        </p>
      </div>
    </div>
  `;

  try {
    const response = await resend.emails.send({
      from,
      to: [recipient],
      replyTo: lead.email,
      subject: `New Roofing Lead (${lead.postcode}): ${lead.fullName} — ${lead.service || "General Enquiry"}`,
      text: textBody,
      html: htmlBody,
    });

    if (response.error) {
      return {
        configured: true,
        sent: false,
        error: response.error.message || "Resend failed to send notification email.",
      };
    }

    return {
      configured: true,
      sent: true,
      id: response.data?.id,
    };
  } catch (err) {
    return {
      configured: true,
      sent: false,
      error: err instanceof Error ? err.message : "Failed to send email via Resend.",
    };
  }
}
