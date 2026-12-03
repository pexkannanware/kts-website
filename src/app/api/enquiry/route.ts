import { enquirySchema } from "@/lib/enquiry/schema";
import { MailerNotConfiguredError, isMailerConfigured, sendEnquiry } from "@/lib/enquiry/mailer";

/* Best-effort, per-instance rate limit. For stronger protection on Vercel,
   add Vercel Firewall rate limiting or a KV-backed limiter. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many enquiries from this connection. Please try again later." }, 429);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    // Honeypot filled: pretend success so bots learn nothing.
    if (fieldErrors.website) return json({ ok: true });
    return json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, 422);
  }

  const enquiry = parsed.data;

  // Submissions faster than 3 seconds are almost certainly automated.
  if (enquiry.startedAt && Date.now() - enquiry.startedAt < 3000) {
    return json({ ok: true });
  }

  if (!isMailerConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] Email not configured — enquiry logged in development only:", enquiry);
      return json({ ok: true, devOnly: true });
    }
    console.error("[enquiry] Email transport is not configured. Set ENQUIRY_TO_EMAIL, ENQUIRY_FROM_EMAIL and RESEND_API_KEY or SMTP_*.");
    return json({ ok: false, error: "We couldn't send your enquiry right now. Please try again shortly." }, 503);
  }

  try {
    await sendEnquiry(enquiry);
    return json({ ok: true });
  } catch (error) {
    if (error instanceof MailerNotConfiguredError) {
      return json({ ok: false, error: "We couldn't send your enquiry right now. Please try again shortly." }, 503);
    }
    console.error("[enquiry] Failed to send enquiry:", error);
    return json({ ok: false, error: "We couldn't send your enquiry right now. Please try again shortly." }, 502);
  }
}
