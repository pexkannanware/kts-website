import Link from "next/link";
import { categoryIcons, programmeAccent } from "@/data/content";
import { isAddOn, programmeBadge, programmeHref, type Programme } from "@/data/programmes";
import Icon from "@/components/ui/Icon";
import { Arrow, cx } from "@/components/ui/primitives";

/** Premium dark course card: gradient icon tile, top accent line and key outcomes. */
export default function ModuleCard({ programme: p, className }: { programme: Programme; className?: string }) {
  const accent = programmeAccent(p);
  return (
    <Link
      href={programmeHref(p)}
      className={cx(
        `accent-${accent}`,
        "module-card group relative flex h-full flex-col overflow-hidden rounded-[24px] p-7 text-white transition-transform duration-300 hover:-translate-y-1.5",
        className,
      )}
    >
      <span className="absolute inset-x-6 top-0 h-[3px] rounded-b-full bg-[image:var(--accent-grad)]" aria-hidden />
      <div className="flex items-center gap-3">
        <span className="icon-grad flex h-14 w-14 items-center justify-center rounded-2xl">
          <Icon name={categoryIcons[p.category]} size={26} />
        </span>
        <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white/85">{programmeBadge(p)}</span>
      </div>
      <h3 className="mt-6 text-[1.55rem] leading-tight text-white">{p.navLabel}</h3>
      <ul className="mt-5 flex-1 space-y-2.5">
        {p.outcomes.slice(0, 4).map((o) => (
          <li key={o} className="flex gap-3 text-white/85">
            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-on)]">
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden>
                <path d="m2.5 6.2 2.2 2.2 4.8-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="leading-snug">{o}</span>
          </li>
        ))}
      </ul>
      <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/12 pt-5">
        <span className="rounded-full bg-sun px-3 py-1 text-sm font-bold text-ink">{isAddOn(p) ? "Included free" : "Fee: Contact us"}</span>
        <span className="inline-flex items-center gap-2 font-bold text-white">
          Details <Arrow className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
