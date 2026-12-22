import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { buildAiSystemInstruction, companyInfo } from "@/Constants/data";
import { getGeminiClient, isGeminiConfigured } from "@/lib/gemini";
import { checkRateLimit, processLeadSubmission } from "@/lib/leads";
import { leadSchema } from "@/lib/validation";

export const runtime = "nodejs";

const messageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  content: z.string().trim().min(1).max(3000),
});

const aiRequestSchema = z.object({
  messages: z.array(messageSchema).max(30).optional().default([]),
  audio: z
    .object({
      data: z.string().min(1).max(12_000_000),
      mimeType: z.enum([
        "audio/webm",
        "audio/webm;codecs=opus",
        "audio/ogg",
        "audio/mp4",
        "audio/wav",
        "audio/mpeg",
        "audio/aac",
      ]),
    })
    .optional(),
  channel: z.enum(["ai_chat", "ai_voice"]).optional().default("ai_chat"),
});

const submitLeadTool = {
  type: "function" as const,
  name: "submitRoofingLead",
  description:
    "Submit a validated customer roofing enquiry or inspection request to Future Roofing Ltd. Only call this AFTER you have collected the customer's full name, phone number, email address, UK postcode, project description, and their explicit agreement to be contacted about their enquiry.",
  parameters: {
    type: "object",
    properties: {
      fullName: {
        type: "string",
        description: "Customer full name.",
      },
      phone: {
        type: "string",
        description: "Customer UK or international phone number.",
      },
      email: {
        type: "string",
        description: "Customer email address.",
      },
      postcode: {
        type: "string",
        description: "Customer UK postcode (e.g. CF10 1AA).",
      },
      service: {
        type: "string",
        description:
          "Requested roofing service (e.g. Roof Replacements, Roof Repairs, Guttering, or Fascias & Soffits).",
      },
      projectDescription: {
        type: "string",
        description: "Summary of the customer's roofing project or issue.",
      },
      preferredDetails: {
        type: "string",
        description: "Optional preferred inspection or consultation day/time details.",
      },
      consent: {
        type: "boolean",
        description:
          "Must be true only after the customer explicitly confirms Future Roofing Ltd may contact them regarding their enquiry.",
      },
    },
    required: ["fullName", "phone", "email", "postcode", "projectDescription", "consent"],
  },
};

type SubmittedLeadSummary = {
  referenceId?: string;
  fullName: string;
  service?: string;
  postcode: string;
  emailSent?: boolean;
  emailConfigured?: boolean;
  persisted?: boolean;
};

type ContentBlock =
  | { type: "text"; text: string }
  | { type: "audio"; mime_type: string; data: string };

type InputStep =
  | { type: "user_input"; content: ContentBlock[] }
  | { type: "model_output"; content: ContentBlock[] };

export async function POST(req: NextRequest) {
  const clientIp =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip")?.trim() ||
    "unknown";

  if (!checkRateLimit(`ai:${clientIp}`)) {
    return NextResponse.json(
      {
        error: "Too many assistant requests. Please wait a moment and try again.",
      },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = aiRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid assistant request format." },
      { status: 400 }
    );
  }

  const { messages, audio, channel } = parsed.data;
  if (messages.length === 0 && !audio) {
    return NextResponse.json(
      { error: "Please provide a message or voice recording." },
      { status: 400 }
    );
  }

  if (!isGeminiConfigured()) {
    return NextResponse.json(
      {
        error: `The AI assistant is currently unavailable because GEMINI_API_KEY is not configured. Please call ${companyInfo.phoneDisplay} or email ${companyInfo.email} directly.`,
      },
      { status: 503 }
    );
  }

  const ai = getGeminiClient();
  if (!ai) {
    return NextResponse.json(
      { error: "AI service could not be initialized." },
      { status: 503 }
    );
  }

  const systemInstruction = buildAiSystemInstruction();

  const historyInput: InputStep[] = messages.map((msg) => ({
    type: msg.role === "user" ? "user_input" : "model_output",
    content: [{ type: "text", text: msg.content }],
  }));

  if (audio) {
    const cleanMime = audio.mimeType.split(";")[0];
    historyInput.push({
      type: "user_input",
      content: [
        { type: "audio", mime_type: cleanMime, data: audio.data },
        {
          type: "text",
          text: "Please listen to the customer's voice message above and respond helpfully as Future Roofing Ltd's assistant.",
        },
      ],
    });
  }

  try {
    const interaction1 = await ai.interactions.create({
      model: "gemini-helium",
      input: historyInput as Parameters<typeof ai.interactions.create>[0]["input"],
      system_instruction: systemInstruction,
      tools: [submitLeadTool],
      store: false,
    });

    const functionCalls = (interaction1.steps ?? []).filter(
      (step): step is Extract<typeof step, { type: "function_call" }> =>
        step.type === "function_call"
    );

    if (functionCalls.length === 0) {
      return NextResponse.json({
        reply:
          interaction1.output_text?.trim() ||
          `I'm sorry, I couldn't generate a response. Please call us on ${companyInfo.phoneDisplay}.`,
      });
    }

    let leadSubmitted: SubmittedLeadSummary | undefined;

    const resultSteps = await Promise.all(
      functionCalls.map(async (call) => {
        if (call.name !== "submitRoofingLead") {
          return {
            type: "function_result" as const,
            call_id: call.id,
            name: call.name,
            result: JSON.stringify({ ok: false, error: "Unsupported tool." }),
          };
        }

        let toolArgs: Record<string, unknown> = {};
        if (typeof call.arguments === "string") {
          try {
            toolArgs = JSON.parse(call.arguments) as Record<string, unknown>;
          } catch {
            toolArgs = {};
          }
        } else if (call.arguments && typeof call.arguments === "object") {
          toolArgs = call.arguments as Record<string, unknown>;
        }

        const leadParsed = leadSchema.safeParse({
          fullName: toolArgs.fullName,
          phone: toolArgs.phone,
          email: toolArgs.email,
          postcode: toolArgs.postcode,
          service: toolArgs.service ?? "",
          projectDescription: toolArgs.projectDescription,
          preferredDetails: toolArgs.preferredDetails ?? "",
          consent: toolArgs.consent,
          source: channel,
          website: "",
        });

        if (!leadParsed.success) {
          return {
            type: "function_result" as const,
            call_id: call.id,
            name: call.name,
            result: JSON.stringify({
              ok: false,
              error: "Validation failed. Please ask the customer for valid details.",
              issues: leadParsed.error.issues.map((i) => ({
                field: String(i.path[0] ?? "field"),
                message: i.message,
              })),
            }),
          };
        }

        const outcome = await processLeadSubmission(leadParsed.data);
        if (outcome.ok) {
          leadSubmitted = {
            referenceId: outcome.referenceId,
            fullName: leadParsed.data.fullName,
            service: leadParsed.data.service || undefined,
            postcode: leadParsed.data.postcode,
            emailSent: outcome.emailSent,
            emailConfigured: outcome.emailConfigured,
            persisted: outcome.persisted,
          };
        }

        return {
          type: "function_result" as const,
          call_id: call.id,
          name: call.name,
          result: JSON.stringify({
            ok: outcome.ok,
            referenceId: outcome.referenceId,
            emailSent: outcome.emailSent,
            emailConfigured: outcome.emailConfigured,
            persisted: outcome.persisted,
            appointmentConfirmed: false,
            note: "Appointment is NOT confirmed yet; Future Roofing Ltd will follow up directly to confirm timing.",
          }),
        };
      })
    );

    const continuationInput = [
      ...historyInput,
      ...(interaction1.steps ?? []),
      ...resultSteps,
    ];

    const interaction2 = await ai.interactions.create({
      model: "gemini-helium",
      input: continuationInput as Parameters<typeof ai.interactions.create>[0]["input"],
      system_instruction: systemInstruction,
      tools: [submitLeadTool],
      store: false,
    });

    return NextResponse.json({
      reply:
        interaction2.output_text?.trim() ||
        `Thank you — your enquiry request has been handled. Our team will follow up on ${companyInfo.phoneDisplay}.`,
      leadSubmitted,
    });
  } catch (err) {
    console.error("Gemini AI route error:", err);
    const status =
      typeof err === "object" && err !== null && "status" in err && typeof err.status === "number"
        ? err.status
        : 500;

    let errorMessage = `The AI assistant could not respond right now. Please call ${companyInfo.phoneDisplay} or email ${companyInfo.email}.`;
    if (status === 401 || status === 403) {
      errorMessage =
        "The AI assistant could not authenticate with the Gemini API. Please check GEMINI_API_KEY configuration.";
    } else if (status === 429) {
      errorMessage =
        "The AI assistant is temporarily busy due to rate limits. Please try again shortly or call us directly.";
    }

    return NextResponse.json({ error: errorMessage }, { status: status >= 400 && status < 600 ? status : 500 });
  }
}
