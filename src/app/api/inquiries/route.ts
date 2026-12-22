import { NextRequest, NextResponse } from "next/server";
import { extractFieldErrors, leadSchema } from "@/lib/validation";
import { checkRateLimit, processLeadSubmission } from "@/lib/leads";
import { quoteFormLabels } from "@/Constants/data";
import type { InquiryApiResponse } from "@/types";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown";

  if (!checkRateLimit(`inquiry:${clientIp}`)) {
    return NextResponse.json<InquiryApiResponse>(
      {
        ok: false,
        message: "Too many enquiries sent from this connection. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json<InquiryApiResponse>(
      {
        ok: false,
        message: "Invalid request payload.",
      },
      { status: 400 }
    );
  }

  const parsed = leadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json<InquiryApiResponse>(
      {
        ok: false,
        message: "Please check the highlighted fields and try again.",
        fieldErrors: extractFieldErrors(parsed.error),
      },
      { status: 400 }
    );
  }

  // Honeypot anti-spam trap: silently succeed without dispatching email/db
  if (parsed.data.website && parsed.data.website.trim().length > 0) {
    return NextResponse.json<InquiryApiResponse>(
      {
        ok: true,
        message: quoteFormLabels.successEmailSentMessage,
        emailSent: false,
        emailConfigured: false,
        persisted: false,
      },
      { status: 200 }
    );
  }

  try {
    const result = await processLeadSubmission(parsed.data);
    return NextResponse.json<InquiryApiResponse>(result, { status: 200 });
  } catch (err) {
    console.error("Failed to process roofing inquiry:", err);
    return NextResponse.json<InquiryApiResponse>(
      {
        ok: false,
        message: quoteFormLabels.genericErrorMessage,
      },
      { status: 500 }
    );
  }
}
