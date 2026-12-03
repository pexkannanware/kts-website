/**
 * Single source of truth for where "Enrol / Apply / Enquire" actions lead.
 *
 * Today every enrolment action goes to the enquiry form, pre-filled with the
 * programme. When batch scheduling or calendar booking go live, change the
 * logic here and every button across the site follows.
 */

export type EnrolIntent = "enrol" | "enquire" | "corporate" | "counselling";

export interface EnrolTarget {
  href: string;
  label: string;
}

export function enrolTarget(options: { programmeSlug?: string; intent?: EnrolIntent } = {}): EnrolTarget {
  const { programmeSlug, intent = "enquire" } = options;
  const params = new URLSearchParams();
  if (programmeSlug) params.set("programme", programmeSlug);
  if (intent === "corporate") params.set("profile", "corporate");
  const query = params.toString();
  const href = `/contact${query ? `?${query}` : ""}#enquire`;

  const labels: Record<EnrolIntent, string> = {
    enrol: "Enquire to enrol",
    enquire: "Enquire now",
    corporate: "Request a training proposal",
    counselling: "Speak with a counsellor",
  };

  return { href, label: labels[intent] };
}
