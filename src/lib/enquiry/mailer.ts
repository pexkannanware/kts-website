import "server-only";
import nodemailer from "nodemailer";
import { contactTimes, formatOptions, labelFor, learnerProfiles, type Enquiry } from "./schema";
import { enquiryProgrammeOptions } from "@/data/programmes";
import { site } from "@/config/site";

/**
 * Enquiry delivery.
 *
 * Configure ONE transport via environment variables:
 *   - Resend:  RESEND_API_KEY
 *   - SMTP:    SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS (SMTP_SECURE optional)
 * Recipients: ENQUIRY_TO_EMAIL (comma-separated list supported)
 * Sender:     ENQUIRY_FROM_EMAIL, e.g. "KTS Website <enquiries@yourdomain>"
 */

export class MailerNotConfiguredError extends Error {}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function recipients(): string[] {
  return (process.env.ENQUIRY_TO_EMAIL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function isMailerConfigured(): boolean {
  const hasTransport = Boolean(process.env.RESEND_API_KEY || process.env.SMTP_HOST);
  return hasTransport && recipients().length > 0 && Boolean(process.env.ENQUIRY_FROM_EMAIL);
}

function buildMessage(e: Enquiry) {
  const programmeLabel = labelFor(enquiryProgrammeOptions, e.programme);
  const rows: [string, string][] = [
    ["Name", e.fullName],
    ["Email", e.email],
    ["Mobile", e.mobile],
    ["Learner profile", labelFor(learnerProfiles, e.profile)],
    ...(e.organisation ? ([["Organisation", e.organisation]] as [string, string][]) : []),
    ["Programme of interest", programmeLabel],
    ["Preferred format", labelFor(formatOptions, e.format)],
    ["Preferred time to contact", labelFor(contactTimes, e.contactTime)],
    ["Message", e.message || "—"],
    ["Submitted from", e.sourcePage || "—"],
    ["Consent to be contacted", "Yes"],
  ];

  const subject = `New KTS enquiry: ${programmeLabel} — ${e.fullName}`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<!doctype html><html><body style="margin:0;background:#f4f6fb;font-family:Arial,Helvetica,sans-serif;color:#0b1626">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #ddd5c6">
      <tr><td style="background:#06080d;color:#ffffff;padding:20px 24px;font-size:13px;letter-spacing:2px;text-transform:uppercase">
        <span style="color:#fba919">&#9632;</span>&nbsp; ${escapeHtml(site.shortName)} website enquiry
      </td></tr>
      <tr><td style="padding:24px 24px 8px;font-size:20px;font-weight:bold">${escapeHtml(programmeLabel)}</td></tr>
      <tr><td style="padding:0 24px 24px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;line-height:1.5">
          ${rows
            .map(
              ([k, v]) =>
                `<tr><td style="padding:8px 12px 8px 0;border-bottom:1px solid #ece5d8;color:#5d6675;width:38%;vertical-align:top">${escapeHtml(k)}</td><td style="padding:8px 0;border-bottom:1px solid #ece5d8;white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
            )
            .join("")}
        </table>
      </td></tr>
      <tr><td style="padding:0 24px 24px;font-size:12px;color:#5d6675">Reply to this email to respond directly to ${escapeHtml(e.fullName)}.</td></tr>
    </table>
  </td></tr></table></body></html>`;

  return { subject, text, html };
}

export async function sendEnquiry(e: Enquiry): Promise<void> {
  if (!isMailerConfigured()) throw new MailerNotConfiguredError("Enquiry email is not configured.");

  const to = recipients();
  const from = process.env.ENQUIRY_FROM_EMAIL as string;
  const { subject, text, html } = buildMessage(e);

  if (process.env.RESEND_API_KEY) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, reply_to: e.email, subject, text, html }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw new Error(`Resend responded ${res.status}: ${detail.slice(0, 300)}`);
    }
    return;
  }

  const port = Number(process.env.SMTP_PORT ?? 587);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === "true" : port === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    connectionTimeout: 15000,
  });
  await transporter.sendMail({ from, to, replyTo: e.email, subject, text, html });
}
