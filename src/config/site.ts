/**
 * Central site configuration.
 *
 * IMPORTANT: details that are not yet finalised (phone, WhatsApp, address,
 * social links, fees, schedules, trainer profiles) are
 * deliberately NOT hard-coded. Contact channels are read from environment
 * variables and are only rendered when a value is present, so nothing
 * placeholder-like is ever shown publicly.
 */

function env(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value ? value : undefined;
}

export const site = {
  name: "KTS Professional Finishing School",
  shortName: "KTS",
  descriptor: "Professional Finishing School",
  promise: "From Learning to Earning. From Potential to Performance.",
  signOff: "Building Skills. Shaping Professionals. Developing Leaders.",
  description:
    "KTS is a professional finishing school in Chennai offering in-person classroom training: career-stage SAP and technology programmes, each with free finishing school add-ons in communication, soft skills, leadership and career readiness.",
  /** Where classes are held. Used in page copy, metadata and structured data. */
  location: { city: "Chennai", region: "Tamil Nadu", regionCode: "IN-TN", country: "IN" },
  url: (env("NEXT_PUBLIC_SITE_URL") ?? "http://localhost:3000").replace(/\/+$/, ""),
} as const;

/** Public contact channels. Each renders only when configured. */
export const contact = {
  email: env("NEXT_PUBLIC_CONTACT_EMAIL"),
  phone: env("NEXT_PUBLIC_CONTACT_PHONE"),
  whatsapp: env("NEXT_PUBLIC_WHATSAPP_NUMBER"),
  address: env("NEXT_PUBLIC_CAMPUS_ADDRESS"),
  mapUrl: env("NEXT_PUBLIC_CAMPUS_MAP_URL"),
};

/**
 * Where the enquiry form sends visitors (via their email app) if saving to the sheet fails,
 * so no enquiry is lost. The public contact email wins when it is configured.
 */
export const enquiryFallbackEmail = contact.email ?? "info@ktsfinishingschool.com";

export const socials = [
  { label: "LinkedIn", href: env("NEXT_PUBLIC_LINKEDIN_URL") },
  { label: "Instagram", href: env("NEXT_PUBLIC_INSTAGRAM_URL") },
  { label: "YouTube", href: env("NEXT_PUBLIC_YOUTUBE_URL") },
].filter((s): s is { label: string; href: string } => Boolean(s.href));

/**
 * Feature flags. Batch scheduling and calendar booking are built as
 * extension points (see src/lib/scheduling) and stay off until real
 * batch data and a booking provider are connected.
 */
export const features = {
  batchScheduling: env("NEXT_PUBLIC_FEATURE_BATCH_SCHEDULING") === "true",
  calendarBooking: env("NEXT_PUBLIC_FEATURE_CALENDAR_BOOKING") === "true",
};

export function whatsappHref(number: string): string {
  return `https://wa.me/${number.replace(/[^\d]/g, "")}`;
}
