/* Choices offered by the enquiry form. Values are checked in the browser (src/lib/validation.ts);
   the sheet receives the labels. */

export const learnerProfiles = [
  { value: "fresh-graduate", label: "Fresh graduate (0–2 years' experience)" },
  { value: "working-professional", label: "Experienced professional" },
  { value: "returning-professional", label: "Returning to work after a career break" },
  { value: "corporate", label: "Company / HR representative" },
  { value: "institution", label: "Institution representative" },
] as const;

export const formatOptions = [
  { value: "classroom", label: "Classroom (in person)" },
  { value: "online", label: "Online" },
  { value: "hybrid", label: "Hybrid" },
  { value: "no-preference", label: "No preference" },
] as const;

export const contactTimes = [
  { value: "morning", label: "Morning (9am – 12pm)" },
  { value: "afternoon", label: "Afternoon (12pm – 4pm)" },
  { value: "evening", label: "Evening (4pm – 7pm)" },
  { value: "any", label: "Any time" },
] as const;

export const valuesOf = (opts: readonly { value: string }[]) => opts.map((o) => o.value);

export function labelFor(options: readonly { value: string; label: string }[], value: string): string {
  return options.find((o) => o.value === value)?.label ?? value;
}
