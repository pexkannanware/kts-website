import Link from "next/link";
import { addOnProgrammes, pathways, programmeHref } from "@/data/programmes";
import Icon from "@/components/ui/Icon";
import { Arrow, cx } from "@/components/ui/primitives";

function Operator({ symbol }: { symbol: string }) {
  return (
    <span className="mx-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-tangerine text-2xl font-bold leading-none text-ink shadow-[0_10px_24px_-10px_rgba(194,65,43,0.7)]" aria-hidden>
      {symbol}
    </span>
  );
}

/**
 * How KTS courses fit together:
 * career-stage programme + finishing school add-ons (included free) = workplace-ready professional.
 */
export default function AddOnFormula({ dark = false, className }: { dark?: boolean; className?: string }) {
  const box = cx("flex h-full flex-col rounded-[24px] p-6 lg:p-7", dark ? "bg-white text-ink" : "bg-white ring-1 ring-line");
  return (
    <div className={className}>
      <div className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1fr_auto_0.8fr]">
        {/* 1. Career-stage programme */}
        <div className={cx(box, "accent-violet")}>
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-[var(--accent-ink)]">Your programme</p>
          <h3 className="mt-2 text-[1.35rem] text-indigo">Choose a career-stage programme</h3>
          <ul className="mt-4 flex-1 space-y-1.5">
            {pathways.map((pw) => (
              <li key={pw.slug}>
                <Link href={`/courses#${pw.slug}`} className="group flex items-center justify-between gap-2 text-body hover:text-indigo">
                  {pw.label}
                  <Arrow size={15} className="shrink-0 text-violet-700 opacity-60 group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Operator symbol="+" />

        {/* 2. Add-ons */}
        <div className={cx(box, "accent-tangerine")}>
          <p className="flex flex-wrap items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-[var(--accent-ink)]">
            Included free
            <span className="rounded-full bg-tangerine px-2 py-0.5 text-[0.72rem] font-extrabold text-ink">FREE</span>
          </p>
          <h3 className="mt-2 text-[1.35rem] text-indigo">4 finishing school add-ons</h3>
          <ul className="mt-4 flex flex-1 flex-wrap content-start gap-2">
            {addOnProgrammes.map((p) => (
              <li key={p.slug}>
                <Link
                  href={programmeHref(p)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-tangerine-50 px-3 py-1.5 text-[0.95rem] font-semibold text-indigo ring-1 ring-tangerine-100 hover:ring-tangerine"
                >
                  <span className="text-tangerine-700" aria-hidden>
                    +
                  </span>
                  {p.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <Operator symbol="=" />

        {/* 3. Result */}
        <div className={cx("flex h-full flex-col justify-center rounded-[24px] p-6 lg:p-7", dark ? "bg-sun text-ink" : "bg-indigo text-white")}>
          <span className={cx("flex h-11 w-11 items-center justify-center rounded-xl", dark ? "bg-ink text-sun" : "bg-sun text-ink")}>
            <Icon name="signature" size={22} />
          </span>
          <p className={cx("mt-4 font-serif text-[1.35rem] font-semibold leading-snug", dark ? "text-ink" : "text-white")}>
            Technical skill, finished with professional confidence.
          </p>
        </div>
      </div>

      <p className={cx("mt-5 text-center text-lg", dark ? "text-white/85" : "text-body")}>
        Every career-stage programme comes with all four add-ons <strong className={dark ? "text-white" : "text-indigo"}>at no extra cost</strong>.
      </p>
    </div>
  );
}
