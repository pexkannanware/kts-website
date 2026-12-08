// Validation rules for the enquiry form. The sheet script (integrations/google-sheets/Code.gs)
// re-checks the essentials, since anyone can call it directly.

export type FieldRule = {
  /** Used in messages, e.g. "Enter your {label}". Lower case. */
  label: string;
  required?: boolean;
  kind?: "name" | "email" | "phone" | "text";
  min?: number;
  max?: number;
  /** Allowed values, for selects. */
  oneOf?: readonly string[];
};

export type FormRules = Record<string, FieldRule>;

const EMAIL = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;
// Letters from any script, plus spaces, dots, apostrophes and hyphens.
const NAME = /^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u;
// Digits with the usual separators, optionally starting with +.
const PHONE = /^\+?[\d\s().-]+$/;

/** The error message for one value, or "" when it is valid. */
export function checkField(raw: string, rule: FieldRule): string {
  const value = raw.trim();
  if (!value) return rule.required ? `${rule.oneOf ? "Choose" : "Enter"} your ${rule.label}.` : "";
  if (rule.oneOf && !rule.oneOf.includes(value)) return `Choose your ${rule.label}.`;

  switch (rule.kind) {
    case "name":
      if (!NAME.test(value)) return `Use letters only in your ${rule.label}.`;
      break;
    case "email":
      if (value.length > 254 || !EMAIL.test(value)) return "Enter a valid email address, like name@company.com.";
      break;
    case "phone": {
      const digits = value.replace(/\D/g, "").length;
      if (!PHONE.test(value) || digits < 7 || digits > 15)
        return "Enter a valid phone number (7–15 digits, with country code if outside India).";
      break;
    }
  }

  if (rule.min && value.length < rule.min) return `Your ${rule.label} needs at least ${rule.min} characters.`;
  if (rule.max && value.length > rule.max) return `Keep your ${rule.label} under ${rule.max} characters.`;
  return "";
}

/** Errors for every field in `rules`, keyed by field name; empty when the form is valid. */
export function checkForm(data: FormData, rules: FormRules): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const [name, rule] of Object.entries(rules)) {
    const message = checkField(String(data.get(name) ?? ""), rule);
    if (message) errors[name] = message;
  }
  return errors;
}
