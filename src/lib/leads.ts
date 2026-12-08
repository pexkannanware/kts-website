// Sends enquiry-form submissions to the Google Sheet behind a Google Apps Script web app
// (setup: integrations/google-sheets/README.md). The browser posts straight to the script;
// the URL is baked in at build time.

export const LEADS_ENDPOINT = (process.env.NEXT_PUBLIC_LEADS_ENDPOINT || "").trim();

// The value in the sheet's "Source" column. Keep in step with SOURCES in
// integrations/google-sheets/Code.gs.
export type LeadSource = "KTS Website";

export type LeadFields = {
  name: string;
  organization?: string;
  /** "I am a …" learner profile (Institution Type column). */
  institutionType?: string;
  /** Programme of interest (Interested In column). */
  interest?: string;
  email: string;
  phone?: string;
  message?: string;
  /** Preferred format: classroom, online, … */
  format?: string;
  /** Preferred time to contact. */
  contactTime?: string;
};

/** Name of the hidden anti-spam field. Real visitors leave it empty; bots tend to fill it. */
export const HONEYPOT_FIELD = "website";

/**
 * Records one lead in the sheet. Resolves true only when the script confirms the row was
 * written, so callers can fall back to email when it returns false (not configured,
 * offline, or the script refused it).
 */
export async function submitLead(source: LeadSource, fields: LeadFields, honeypot = ""): Promise<boolean> {
  if (!LEADS_ENDPOINT) return false;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    // No Content-Type header: the body goes as text/plain, a "simple" request that Apps
    // Script accepts without a CORS preflight (which it cannot answer).
    const response = await fetch(LEADS_ENDPOINT, {
      method: "POST",
      body: JSON.stringify({
        source,
        ...fields,
        page: window.location.href,
        [HONEYPOT_FIELD]: honeypot,
      }),
      redirect: "follow",
      signal: controller.signal,
    });
    if (!response.ok) return false;
    const result = (await response.json()) as { ok?: boolean };
    return result.ok === true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** Trimmed string value of a form field. */
export function fieldValue(data: FormData, key: string): string {
  return String(data.get(key) ?? "").trim();
}
