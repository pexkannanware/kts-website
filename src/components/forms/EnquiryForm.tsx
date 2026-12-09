"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type FocusEvent, type FormEvent, type ReactNode } from "react";
import { enquiryFallbackEmail } from "@/config/site";
import { enquiryProgrammeOptions, getProgramme } from "@/data/programmes";
import { contactTimes, formatOptions, labelFor, learnerProfiles, valuesOf } from "@/lib/enquiry/options";
import { fieldValue, HONEYPOT_FIELD, submitLead } from "@/lib/leads";
import { checkField, checkForm, type FormRules } from "@/lib/validation";
import { Honeypot } from "@/components/forms/Honeypot";
import { Arrow, cx } from "@/components/ui/primitives";

type Status = "idle" | "submitting" | "success" | "emailed";
type Errors = Record<string, string>;

const MESSAGE_MAX = 2000;
const CONSENT_ERROR = "Please confirm you agree to be contacted.";

// Shared rules from src/lib/validation.ts. Organisation is checked only while it is shown.
const RULES: FormRules = {
  fullName: { label: "full name", required: true, kind: "name", min: 2, max: 100 },
  email: { label: "email address", required: true, kind: "email" },
  mobile: { label: "mobile number", required: true, kind: "phone" },
  profile: { label: "profile", required: true, oneOf: valuesOf(learnerProfiles) },
  organisation: { label: "organisation name", min: 2, max: 200 },
  programme: { label: "programme", required: true, oneOf: valuesOf(enquiryProgrammeOptions) },
  format: { label: "preferred format", oneOf: valuesOf(formatOptions) },
  contactTime: { label: "preferred time to contact", oneOf: valuesOf(contactTimes) },
  message: { label: "message", max: MESSAGE_MAX },
};

const fieldBase =
  "mt-2 block min-h-[3.25rem] w-full rounded-xl border-2 bg-white px-4 py-3 text-[1.05rem] text-indigo placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-4 focus:ring-violet/30";

export default function EnquiryForm({ defaultProgramme, defaultProfile }: { defaultProgramme?: string; defaultProfile?: string }) {
  const params = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [formError, setFormError] = useState<string>("");
  const [firstName, setFirstName] = useState("");
  const pointerDown = useRef(false);
  const thanksRef = useRef<HTMLDivElement>(null);

  // The thank-you note is far shorter than the form, so bring it into view (and announce it).
  useEffect(() => {
    if (status !== "success") return;
    thanksRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    thanksRef.current?.focus({ preventScroll: true });
  }, [status]);
  const prefillProgramme = useMemo(() => {
    const p = params.get("programme") ?? defaultProgramme ?? "";
    return enquiryProgrammeOptions.some((o) => o.value === p) ? p : "";
  }, [params, defaultProgramme]);

  // Career-stage programmes come with the finishing school add-ons included free.
  const [programme, setProgramme] = useState<string>(prefillProgramme);
  const [lastProgramme, setLastProgramme] = useState(prefillProgramme);
  if (prefillProgramme !== lastProgramme) {
    setLastProgramme(prefillProgramme);
    setProgramme(prefillProgramme);
  }
  const includesAddOns = Boolean(getProgramme(programme)?.pathway);

  const rawProfile = params.get("profile") ?? defaultProfile ?? "";
  const prefillProfile = learnerProfiles.some((p) => p.value === rawProfile) ? rawProfile : "";
  const [profile, setProfile] = useState<string>(prefillProfile);
  const [lastPrefill, setLastPrefill] = useState(prefillProfile);
  if (prefillProfile !== lastPrefill) {
    setLastPrefill(prefillProfile);
    if (prefillProfile) setProfile(prefillProfile);
  }

  const groupedProgrammes = useMemo(() => {
    const groups = new Map<string, { value: string; label: string }[]>();
    for (const o of enquiryProgrammeOptions) {
      groups.set(o.group, [...(groups.get(o.group) ?? []), o]);
    }
    return [...groups.entries()];
  }, []);

  const isCorporate = profile === "corporate" || profile === "institution";
  const rules: FormRules = useMemo(
    () => (isCorporate ? RULES : Object.fromEntries(Object.entries(RULES).filter(([name]) => name !== "organisation"))),
    [isCorporate],
  );

  // Check a field when the visitor leaves it, then keep its error current while they fix it.
  const recheck = (name: string, value: string, checked?: boolean) => {
    if (name === "consent") {
      setErrors((prev) => ({ ...prev, consent: checked ? "" : CONSENT_ERROR }));
      return;
    }
    const rule = rules[name];
    if (rule) setErrors((prev) => ({ ...prev, [name]: checkField(value, rule) }));
  };
  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    const { name, value } = event.target as EventTarget as HTMLInputElement;
    if (!rules[name]) return;
    const show = () => {
      setTouched((prev) => ({ ...prev, [name]: true }));
      recheck(name, value);
    };
    // A new error message pushes the fields below it down. If the visitor is mid-click (on the
    // consent box or the submit button, say), wait until that click has landed so it isn't lost.
    if (pointerDown.current) window.addEventListener("pointerup", () => setTimeout(show, 0), { once: true });
    else show();
  };
  useEffect(() => {
    const down = () => (pointerDown.current = true);
    const up = () => (pointerDown.current = false);
    window.addEventListener("pointerdown", down, true);
    window.addEventListener("pointerup", up, true);
    window.addEventListener("pointercancel", up, true);
    return () => {
      window.removeEventListener("pointerdown", down, true);
      window.removeEventListener("pointerup", up, true);
      window.removeEventListener("pointercancel", up, true);
    };
  }, []);
  const onInput = (event: FormEvent<HTMLFormElement>) => {
    const { name, value, checked } = event.target as EventTarget as HTMLInputElement;
    if (touched[name] || errors[name]) recheck(name, value, checked);
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;
    const fd = new FormData(form);

    const found = checkForm(fd, rules);
    if (fd.get("consent") !== "on") found.consent = CONSENT_ERROR;
    setErrors(found);
    setTouched(Object.fromEntries([...Object.keys(rules), "consent"].map((name) => [name, true])));
    const firstInvalid = [...Object.keys(rules), "consent"].find((name) => found[name]);
    if (firstInvalid) {
      setFormError("Please check the highlighted fields.");
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    const lead = {
      name: fieldValue(fd, "fullName"),
      email: fieldValue(fd, "email"),
      phone: fieldValue(fd, "mobile"),
      institutionType: labelFor(learnerProfiles, fieldValue(fd, "profile")),
      organization: isCorporate ? fieldValue(fd, "organisation") : "",
      interest: labelFor(enquiryProgrammeOptions, fieldValue(fd, "programme")),
      format: labelFor(formatOptions, fieldValue(fd, "format")),
      contactTime: labelFor(contactTimes, fieldValue(fd, "contactTime")),
      message: fieldValue(fd, "message"),
    };

    setFormError("");
    setStatus("submitting");
    if (await submitLead("KTS Website", lead, fieldValue(fd, HONEYPOT_FIELD))) {
      setFirstName(lead.name.split(/\s+/)[0]);
      setStatus("success");
      form.reset();
      return;
    }

    // Saving failed or isn't configured: hand the enquiry to the visitor's email app instead.
    const subject = encodeURIComponent(`KTS enquiry: ${lead.interest} — ${lead.name}`);
    const body = encodeURIComponent(
      [
        `Name: ${lead.name}`,
        `Email: ${lead.email}`,
        `Mobile: ${lead.phone}`,
        `I am a: ${lead.institutionType}`,
        ...(lead.organization ? [`Organisation: ${lead.organization}`] : []),
        `Programme of interest: ${lead.interest}`,
        `Preferred format: ${lead.format}`,
        `Preferred time to contact: ${lead.contactTime}`,
        "",
        lead.message,
      ].join("\n"),
    );
    setStatus("emailed");
    window.location.href = `mailto:${enquiryFallbackEmail}?subject=${subject}&body=${body}`;
  }

  if (status === "success") {
    return (
      <div ref={thanksRef} tabIndex={-1} role="status" aria-live="polite" className="py-10 text-center focus:outline-none">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 text-violet-700">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
            <path d="M7 14.5l4.5 4.5L21 9.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-6 text-3xl text-indigo">Thank you{firstName ? `, ${firstName}` : ""} — your enquiry is with us.</h3>
        <p className="mx-auto mt-4 max-w-md text-body">
          Our admissions team will contact you with the current schedule, fee and admission details for your chosen programme.
        </p>
        <button
          type="button"
          onClick={() => {
            setErrors({});
            setTouched({});
            setStatus("idle");
          }}
          className="mt-8 font-semibold text-violet-700 underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onBlur={onBlur}
      onInput={onInput}
      onChange={onInput}
      noValidate
      className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
      aria-describedby={formError ? "form-error" : undefined}
    >
      <Honeypot />
      <Field label="Full name" name="fullName" error={errors.fullName}>
        {(a11y, invalid) => <input {...a11y} name="fullName" autoComplete="name" maxLength={100} className={inputCls(invalid)} />}
      </Field>

      <Field label="Email address" name="email" error={errors.email}>
        {(a11y, invalid) => (
          <input {...a11y} name="email" type="email" autoComplete="email" inputMode="email" maxLength={254} className={inputCls(invalid)} />
        )}
      </Field>

      <Field label="Mobile number" name="mobile" error={errors.mobile}>
        {(a11y, invalid) => (
          <input {...a11y} name="mobile" type="tel" autoComplete="tel" inputMode="tel" maxLength={25} placeholder="+91" className={inputCls(invalid)} />
        )}
      </Field>

      <Field label="I am a" name="profile" error={errors.profile}>
        {(a11y, invalid) => (
          <select {...a11y} name="profile" value={profile} onChange={(e) => setProfile(e.target.value)} className={selectCls(invalid, !profile)}>
            <option value="" disabled>
              Select one
            </option>
            {learnerProfiles.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        )}
      </Field>

      <div className={cx("sm:col-span-2", isCorporate ? "animate-rise" : "hidden")}>
        <Field label="Organisation or institution" name="organisation" error={errors.organisation} optional>
          {(a11y, invalid) => <input {...a11y} name="organisation" autoComplete="organization" maxLength={200} className={inputCls(invalid)} />}
        </Field>
      </div>

      <Field label="Programme of interest" name="programme" error={errors.programme} className="sm:col-span-2">
        {(a11y, invalid) => (
          <select {...a11y} name="programme" value={programme} onChange={(e) => setProgramme(e.target.value)} className={selectCls(invalid)}>
            <option value="" disabled>
              Select a programme
            </option>
            {groupedProgrammes.map(([group, options]) => (
              <optgroup key={group} label={group}>
                {options.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        )}
      </Field>

      {includesAddOns ? (
        <p className="-mt-2 flex items-start gap-3 rounded-xl bg-tangerine-50 px-4 py-3 text-base text-indigo ring-1 ring-tangerine-100 sm:col-span-2">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tangerine font-bold leading-none text-ink" aria-hidden>
            +
          </span>
          <span>
            <strong>Included free:</strong> Communication &amp; Spoken English, Soft Skills, Leadership &amp; Management and Career Readiness.
          </span>
        </p>
      ) : null}

      <Field label="Preferred format" name="format" error={errors.format}>
        {(a11y, invalid) => (
          <select {...a11y} name="format" defaultValue="classroom" className={selectCls(invalid)}>
            {formatOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field label="Preferred time to contact" name="contactTime" error={errors.contactTime}>
        {(a11y, invalid) => (
          <select {...a11y} name="contactTime" defaultValue="any" className={selectCls(invalid)}>
            {contactTimes.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field label="Anything you'd like us to know" name="message" error={errors.message} optional className="sm:col-span-2">
        {(a11y, invalid) => <textarea {...a11y} name="message" rows={3} className={cx(inputCls(invalid), "resize-y")} />}
      </Field>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-base leading-relaxed text-body">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 h-5 w-5 shrink-0 accent-[#29265f]"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "consent-error" : undefined}
          />
          <span>
            I agree to be contacted by KTS about my enquiry by phone, email or WhatsApp. Read our{" "}
            <Link href="/privacy" className="font-semibold text-violet-700 underline underline-offset-4">
              privacy notice
            </Link>
            .
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" className="mt-2 text-base text-[#b42318]">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <div aria-live="polite" className="min-h-[1.5rem]">
          {status === "emailed" ? (
            <p className="text-base text-indigo">
              We couldn&rsquo;t send this directly, so we&rsquo;ve opened your email app with your enquiry. Please press send there. If
              nothing opened, email us at{" "}
              <a href={`mailto:${enquiryFallbackEmail}`} className="font-semibold text-violet-700 underline underline-offset-4">
                {enquiryFallbackEmail}
              </a>
              .
            </p>
          ) : formError ? (
            <p id="form-error" className="text-base font-medium text-[#b42318]">
              {formError}
            </p>
          ) : null}
        </div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex min-h-14 shrink-0 items-center whitespace-nowrap justify-center gap-3 rounded-xl bg-indigo px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-indigo-800 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : "Send enquiry"}
          <Arrow className="text-violet transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </form>
  );
}

function inputCls(invalid: boolean) {
  return cx(fieldBase, invalid ? "border-[#b42318]" : "border-line focus:border-violet-700");
}

function selectCls(invalid: boolean, placeholder = false) {
  return cx(
    fieldBase,
    "appearance-none bg-[url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 10 10'><path d='M1.5 3.5L5 7l3.5-3.5' fill='none' stroke='%23173B45' stroke-width='1.5'/></svg>\")] bg-[length:12px] bg-[right_16px_center] bg-no-repeat pr-10",
    placeholder && "text-muted",
    invalid ? "border-[#b42318]" : "border-line focus:border-violet-700",
  );
}

type FieldA11y = { id: string; "aria-invalid"?: true; "aria-describedby"?: string };

function Field({
  label,
  name,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: (a11y: FieldA11y, invalid: boolean) => ReactNode;
}) {
  const id = `${useId()}-${name}`;
  const errorId = `${id}-error`;
  const a11y: FieldA11y = { id, "aria-invalid": error ? true : undefined, "aria-describedby": error ? errorId : undefined };
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[1rem] font-semibold text-indigo">
        {label}
        {optional ? <span className="ml-2 font-normal text-muted">(optional)</span> : null}
      </label>
      {children(a11y, Boolean(error))}
      {error ? (
        <p id={errorId} className="mt-2 text-base text-[#b42318]">
          {error}
        </p>
      ) : null}
    </div>
  );
}
