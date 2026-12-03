import Image from "next/image";
import Link from "next/link";
import { categoryIcons, programmeAccent } from "@/data/content";
import { isAddOn, programmeBadge, programmeHref, type Programme } from "@/data/programmes";
import Icon from "@/components/ui/Icon";
import { Arrow, cx } from "@/components/ui/primitives";

/** Card linking to a course page, colour-coded by programme area. */
export default function CourseCard({ programme: p, withImage = false, className }: { programme: Programme; withImage?: boolean; className?: string }) {
  const accent = programmeAccent(p);
  const label = programmeBadge(p);
  return (
    <Link
      href={programmeHref(p)}
      className={cx(
        `accent-${accent}`,
        "group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-line transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(41,38,95,0.45)] hover:ring-[var(--accent)]",
        className,
      )}
    >
      <span className="absolute inset-x-0 top-0 z-10 h-1.5 bg-[var(--accent)]" aria-hidden />
      {withImage ? (
        <div className="relative aspect-[16/9] overflow-hidden bg-[var(--accent-soft)]">
          <Image
            src={p.image}
            alt={p.imageAlt}
            fill
            quality={70}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-[50%_25%] transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-on)]">
            <Icon name={categoryIcons[p.category]} size={22} />
          </span>
          <span className="text-[0.95rem] font-semibold text-[var(--accent-ink)]">{label}</span>
        </div>
        <h3 className="mt-4 text-[1.5rem] text-indigo">{p.navLabel}</h3>
        <p className="mt-3 flex-1 text-body">{p.summary}</p>
        <p className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-4 text-base">
          {isAddOn(p) ? (
            <>
              <span className="text-muted">Course fee</span>
              <span className="whitespace-nowrap rounded-full bg-tangerine px-3 py-1 font-bold text-ink">Included free</span>
            </>
          ) : (
            <>
              <span className="text-muted">Course fee</span>
              <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-semibold text-[var(--accent-ink)]">Contact us</span>
            </>
          )}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 font-semibold text-indigo">
          View course details <Arrow className="text-[var(--accent-ink)] transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
