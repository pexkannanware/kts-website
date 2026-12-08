import { HONEYPOT_FIELD } from "@/lib/leads";

/** Hidden field that only bots fill in; the sheet script drops submissions that have it. */
export function Honeypot() {
  return (
    <input
      type="text"
      name={HONEYPOT_FIELD}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }}
    />
  );
}
