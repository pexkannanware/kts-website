import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)}>{children}</div>;
}

type Tone = "light" | "white" | "violet" | "dark";

const sectionTones: Record<Tone, string> = {
  light: "bg-paper text-ink",
  white: "bg-white text-ink",
  violet: "bg-violet-50 text-ink",
  dark: "bg-indigo text-white",
};

export function Section({
  tone = "light",
  id,
  className,
  children,
}: {
  tone?: Tone;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={cx(sectionTones[tone], "py-20 lg:py-28", className)}>
      {children}
    </section>
  );
}

/** Small label above a heading, with a violet rule. */
/** Pill label above a heading: indigo on light surfaces, yellow on dark. */
export function Kicker({ children, dark = false, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={cx("flex", className)}>
      <span
        className={cx(
          "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[0.9rem] font-bold",
          dark ? "bg-sun text-ink" : "bg-indigo text-white",
        )}
      >
        <span className={cx("h-2 w-2 rounded-full", dark ? "bg-ink/70" : "bg-sun")} aria-hidden />
        {children}
      </span>
    </p>
  );
}

export function SectionHeading({
  kicker,
  title,
  lede,
  dark = false,
  center = false,
  className,
  as: Tag = "h2",
}: {
  kicker?: ReactNode;
  title: ReactNode;
  lede?: ReactNode;
  dark?: boolean;
  center?: boolean;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cx("max-w-3xl", center && "mx-auto text-center", className)}>
      {kicker ? <Kicker dark={dark} className={cx(center && "justify-center")}>{kicker}</Kicker> : null}
      <Tag className={cx("mt-5 text-[clamp(2rem,3.8vw,3rem)]", dark ? "text-white" : "text-indigo")}>{title}</Tag>
      {lede ? <p className={cx("mt-5 text-xl leading-relaxed", dark ? "text-white/80" : "text-body")}>{lede}</p> : null}
    </div>
  );
}

type ButtonVariant = "primary" | "accent" | "violet" | "outline" | "outline-light" | "white";

const buttonStyles: Record<ButtonVariant, string> = {
  primary: "btn btn-indigo",
  accent: "btn btn-accent",
  violet: "btn btn-violet",
  outline: "border-2 border-indigo/80 text-indigo transition-colors duration-200 hover:bg-indigo hover:text-white",
  "outline-light": "btn btn-glass",
  white: "bg-white text-indigo transition-colors duration-200 hover:bg-violet-50",
};

export const buttonBase =
  "group inline-flex min-h-[3.25rem] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[1.05rem] font-bold";

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
  arrow = true,
  ...rest
}: { href: string; variant?: ButtonVariant; arrow?: boolean } & Omit<ComponentProps<typeof Link>, "href">) {
  return (
    <Link href={href} className={cx(buttonBase, buttonStyles[variant], className)} {...rest}>
      <span>{children}</span>
      {arrow ? <Arrow className="transition-transform duration-200 group-hover:translate-x-0.5" /> : null}
    </Link>
  );
}

/** Underlined text link with an arrow, for "Read more" style actions. */
export function TextLink({ href, children, dark = false, className }: { href: string; children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      className={cx(
        "group inline-flex items-center gap-2 font-semibold underline decoration-2 underline-offset-[6px]",
        dark ? "text-violet-300 decoration-violet/50 hover:decoration-violet" : "text-violet-700 decoration-violet/50 hover:decoration-violet-700",
        className,
      )}
    >
      {children}
      <Arrow className="transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

export function Arrow({ className, size = 18 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden className={cx("shrink-0", className)}>
      <path d="M1.5 8h12.5M9.5 3.5 14 8l-4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Check({ className }: { className?: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden className={cx("mt-0.5 shrink-0", className)}>
      <circle cx="11" cy="11" r="11" fill="currentColor" fillOpacity="0.16" />
      <path d="m6.5 11.3 3 3 6-6.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A bulleted list with check marks. */
export function CheckList({ items, dark = false, className }: { items: ReactNode[]; dark?: boolean; className?: string }) {
  return (
    <ul className={cx("space-y-3.5", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3.5">
          <Check className={dark ? "text-violet" : "text-violet-700"} />
          <span className={dark ? "text-white/90" : "text-body"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Breadcrumb trail for inner pages. */
export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-base text-white/75">
        <li>
          <Link href="/" className="underline-offset-4 hover:text-white hover:underline">
            Home
          </Link>
        </li>
        {items.map((c) => (
          <li key={c.label} className="flex items-center gap-2">
            <span aria-hidden>/</span>
            {c.href ? (
              <Link href={c.href} className="underline-offset-4 hover:text-white hover:underline">
                {c.label}
              </Link>
            ) : (
              <span className="text-white" aria-current="page">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
