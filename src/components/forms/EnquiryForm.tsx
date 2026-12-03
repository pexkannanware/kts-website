"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { enquiryProgrammeOptions, getProgramme } from "@/data/programmes";
import { contactTimes, enquirySchema, formatOptions, learnerProfiles } from "@/lib/enquiry/schema";
import { Arrow, cx } from "@/components/ui/primitives";

type Status = "idle" | "submitting" | "success" | "error";

const fieldBase =
  "mt-2 block min-h-[3.25rem] w-full rounded-xl border-2 bg-white px-4 py-3 text-[1.05rem] text-indigo placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-4 focus:ring-violet/30";

export default function EnquiryForm({ defaultProgramme, defaultProfile }: { defaultProgramme?: string; defaultProfile?: string }) {
  const params = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const startedAt = useRef<number>(0);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string>("");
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

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const groupedProgrammes = useMemo(() => {
    const groups = new Map<string, { value: string; label: string }[]>();
    for (const o of enquiryProgrammeOptions) {
      groups.set(o.group, [...(groups.get(o.group) ?? []), o]);
    }
    return [...groups.entries()];
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const fd = new FormData(e.currentTarget);
    const payload = {
      fullName: String(fd.get("fullName") ?? ""),
      email: String(fd.get("email") ?? ""),
      mobile: String(fd.get("mobile") ?? ""),
      profile: String(fd.get("profile") ?? ""),
      organisation: String(fd.get("organisation") ?? ""),
      programme: String(fd.get("programme") ?? ""),
      format: String(fd.get("format") ?? "classroom"),
      contactTime: String(fd.get("contactTime") ?? "any"),
      message: String(fd.get("message") ?? ""),
      consent: fd.get("consent") === "on",
      website: String(fd.get("website") ?? ""),
      startedAt: startedAt.current,
      sourcePage: typeof window !== "undefined" ? window.location.pathname + window.location.search : "",
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setFormError("Please check the highlighted fields.");
      const first = Object.keys(next)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setErrors({});
    setFormError("");
    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (res.ok && data.ok) {
        setStatus("success");
        formRef.current?.reset();
        return;
      }
      setErrors(data.fieldErrors ?? {});
      setFormError(data.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setFormError("We couldn't reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="py-10 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100 text-violet-700">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
            <path d="M7 14.5l4.5 4.5L21 9.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h3 className="mt-6 text-3xl text-indigo">Thank you — your enquiry is with us.</h3>
        <p className="mx-auto mt-4 max-w-md text-body">
          Our admissions team will contact you with the current schedule, fee and admission details for your chosen programme.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            startedAt.current = Date.now();
          }}
          className="mt-8 font-semibold text-violet-700 underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const isCorporate = profile === "corporate" || profile === "institution";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-x-8 gap-y-7 sm:grid-cols-2" aria-describedby={formError ? "form-error" : undefined}>
      <Field label="Full name" name="fullName" error={errors.fullName}>
        {(id, invalid) => <input id={id} name="fullName" autoComplete="name" className={inputCls(invalid)} aria-invalid={invalid} />}
      </Field>

      <Field label="Email address" name="email" error={errors.email}>
        {(id, invalid) => (
          <input id={id} name="email" type="email" autoComplete="email" inputMode="email" className={inputCls(invalid)} aria-invalid={invalid} />
        )}
      </Field>

      <Field label="Mobile number" name="mobile" error={errors.mobile}>
        {(id, invalid) => (
          <input id={id} name="mobile" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" className={inputCls(invalid)} aria-invalid={invalid} />
        )}
      </Field>

      <Field label="I am a" name="profile" error={errors.profile}>
        {(id, invalid) => (
          <select
            id={id}
            name="profile"
            value={profile}
            onChange={(e) => setProfile(e.target.value)}
            className={selectCls(invalid, !profile)}
            aria-invalid={invalid}
          >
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
          {(id, invalid) => <input id={id} name="organisation" autoComplete="organization" className={inputCls(invalid)} />}
        </Field>
      </div>

      <Field label="Programme of interest" name="programme" error={errors.programme} className="sm:col-span-2">
        {(id, invalid) => (
          <select
            id={id}
            name="programme"
            value={programme}
            onChange={(e) => setProgramme(e.target.value)}
            className={selectCls(invalid)}
            aria-invalid={invalid}
          >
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
        {(id) => (
          <select id={id} name="format" defaultValue="classroom" className={selectCls(false)}>
            {formatOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field label="Preferred time to contact" name="contactTime" error={errors.contactTime}>
        {(id) => (
          <select id={id} name="contactTime" defaultValue="any" className={selectCls(false)}>
            {contactTimes.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}
      </Field>

      <Field label="Anything you'd like us to know" name="message" error={errors.message} optional className="sm:col-span-2">
        {(id, invalid) => <textarea id={id} name="message" rows={3} className={cx(inputCls(invalid), "resize-y")} aria-invalid={invalid} />}
      </Field>

      {/* Honeypot — hidden from people, visible to naive bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-base leading-relaxed text-body">
          <input
            type="checkbox"
            name="consent"
            className="mt-1 h-5 w-5 shrink-0 accent-[#29265f]"
            aria-invalid={Boolean(errors.consent)}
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
          {formError ? (
            <p id="form-error" className="text-base font-medium text-[#b42318]">
              {formError}
            </p>
          ) : null}
        </div>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-indigo px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-indigo-800 disabled:cursor-wait disabled:opacity-70"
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
  children: (id: string, invalid: boolean) => ReactNode;
}) {
  const id = `${useId()}-${name}`;
  return (
    <div className={className}>
      <label htmlFor={id} className="text-[1rem] font-semibold text-indigo">
        {label}
        {optional ? <span className="ml-2 font-normal text-muted">(optional)</span> : null}
      </label>
      {children(id, Boolean(error))}
      {error ? <p className="mt-2 text-base text-[#b42318]">{error}</p> : null}
    </div>
  );
}
