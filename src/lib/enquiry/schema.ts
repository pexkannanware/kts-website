import { z } from "zod";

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

const values = <T extends readonly { value: string }[]>(opts: T) =>
  opts.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]];

export const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email address.")),
  mobile: z
    .string()
    .trim()
    .min(1, "Please enter your mobile number.")
    .regex(/^\+?[\d\s\-()]{8,20}$/, "Please enter a valid mobile number."),
  profile: z.enum(values(learnerProfiles), { error: "Please choose the option that best describes you." }),
  organisation: z.string().trim().max(160).optional().default(""),
  programme: z.string().trim().min(1, "Please choose a programme.").max(80),
  format: z.enum(values(formatOptions)).default("classroom"),
  contactTime: z.enum(values(contactTimes)).default("any"),
  message: z.string().trim().max(2000, "Please keep your message under 2000 characters.").optional().default(""),
  consent: z.literal(true, { error: "Please confirm you agree to be contacted." }),
  /* Spam controls — not shown to users. */
  website: z.string().max(0).optional().default(""),
  startedAt: z.number().optional(),
  sourcePage: z.string().max(300).optional().default(""),
});

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;

export function labelFor(options: readonly { value: string; label: string }[], value: string): string {
  return options.find((o) => o.value === value)?.label ?? value;
}
