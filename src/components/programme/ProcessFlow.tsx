import { selectionSteps, transformationJourney as journey } from "@/data/content";
import Icon from "@/components/ui/Icon";
import { Arrow, cx } from "@/components/ui/primitives";

const STEP_ACCENTS = ["accent-tangerine", "accent-violet", "accent-indigo", "accent-sun", "accent-tangerine", "accent-violet"];

/* ---------------------------------------------------------------- */
/* Selection process: medallions joined by alternating half-arcs.   */
/* ---------------------------------------------------------------- */
export function SelectionProcess() {
  return (
    <div>
      {/* Desktop: the wave */}
      <ol className="hidden grid-cols-6 lg:grid" aria-label="Selection process">
        {selectionSteps.map((s, i) => {
          const top = i % 2 === 0; // arc above, label below — then alternate
          return (
            <li key={s.title} className={cx(STEP_ACCENTS[i], "relative flex h-[300px] flex-col items-center")}>
              {/* label above for bottom-arc steps */}
              <div className={cx("flex h-[86px] flex-col items-center justify-end text-center", top && "invisible")}>
                <p className="font-serif text-[1.15rem] font-semibold leading-tight text-indigo">{s.title}</p>
                <span className="mt-2 h-7 border-l-2 border-dotted border-[var(--accent)]" aria-hidden />
              </div>

              {/* arc + medallion */}
              <div className="relative flex h-[128px] w-full items-center justify-center">
                <span
                  className="absolute left-1/2 top-1/2 h-[140px] w-[140px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[var(--accent)]"
                  style={{ clipPath: top ? "inset(0 0 50% 0)" : "inset(50% 0 0 0)" }}
                  aria-hidden
                />
                <span className="absolute left-[calc(50%-74px)] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[var(--accent)] bg-white" aria-hidden />
                <span className="absolute left-[calc(50%+62px)] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full border-2 border-[var(--accent)] bg-white" aria-hidden />
                <span className="relative flex h-[92px] w-[92px] items-center justify-center rounded-full bg-white text-[var(--accent-ink)] shadow-[0_14px_30px_-12px_rgba(41,38,95,0.45)] ring-1 ring-line">
                  <Icon name={s.icon} size={38} />
                  <span className="absolute -right-1 -top-1 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--accent-on)]">
                    {i + 1}
                  </span>
                </span>
              </div>

              {/* label below for top-arc steps */}
              <div className={cx("flex h-[86px] flex-col items-center text-center", !top && "invisible")}>
                <span className="mb-2 h-7 border-l-2 border-dotted border-[var(--accent)]" aria-hidden />
                <p className="font-serif text-[1.15rem] font-semibold leading-tight text-indigo">{s.title}</p>
              </div>
              <p className="sr-only">{s.body}</p>
            </li>
          );
        })}
      </ol>
      <ol className="mt-2 hidden grid-cols-6 gap-4 text-center lg:grid" aria-hidden>
        {selectionSteps.map((s) => (
          <li key={s.title} className="text-[0.95rem] leading-snug text-body">
            {s.body}
          </li>
        ))}
      </ol>

      {/* Phones & tablets: vertical timeline */}
      <ol className="relative space-y-4 lg:hidden">
        <span className="absolute bottom-6 left-[27px] top-6 w-[3px] rounded-full bg-gradient-to-b from-tangerine via-violet to-sun" aria-hidden />
        {selectionSteps.map((s, i) => (
          <li key={s.title} className={cx(STEP_ACCENTS[i], "relative flex gap-4")}>
            <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-on)] shadow-[0_10px_24px_-10px_rgba(41,38,95,0.5)]">
              <Icon name={s.icon} size={26} />
            </span>
            <div className="flex-1 rounded-2xl bg-white p-4 ring-1 ring-line">
              <p className="text-sm font-semibold text-[var(--accent-ink)]">Step {i + 1}</p>
              <p className="font-serif text-[1.3rem] font-semibold text-indigo">{s.title}</p>
              <p className="mt-1 text-body">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Transformation journey: ATS → Phase 1 → Phase 2 → TS.             */
/* ---------------------------------------------------------------- */
function Person({ title, short, note, graduate = false }: { title: string; short: string; note: string; graduate?: boolean }) {
  return (
    <div className="flex flex-col items-center text-center">
      <span
        className={cx(
          "flex h-24 w-24 items-center justify-center rounded-full ring-4",
          graduate ? "bg-indigo text-sun ring-sun/40" : "bg-violet-50 text-violet-700 ring-violet-100",
        )}
      >
        <Icon name={graduate ? "signature" : "student"} size={44} />
      </span>
      <p className="mt-4 font-serif text-[1.2rem] font-semibold leading-tight text-indigo">{title}</p>
      <p className="mt-1 text-base font-semibold text-violet-700">({short})</p>
      <p className="mt-1 text-base text-muted">{note}</p>
    </div>
  );
}

function PhaseCard({ phase, i }: { phase: (typeof journey.phases)[number]; i: number }) {
  const accent = i === 0 ? "accent-tangerine" : "accent-violet";
  return (
    <div className={cx(accent, "relative min-h-[230px] overflow-hidden rounded-[28px] rounded-br-[64px] bg-white p-6 pb-20 shadow-[0_24px_50px_-30px_rgba(41,38,95,0.5)] ring-1 ring-line")}>
      <span className="absolute inset-x-0 top-0 h-2 bg-[var(--accent)]" aria-hidden />
      <p className="text-base font-bold uppercase tracking-[0.12em] text-[var(--accent-ink)]">{phase.months}</p>
      <p className="mt-3 inline-flex rounded-lg bg-[var(--accent)] px-3 py-1 font-sans text-lg font-extrabold uppercase tracking-wide text-[var(--accent-on)]">
        {phase.stage}
      </p>
      <p className="mt-4 text-lg text-body">{phase.body}</p>
      <p className="absolute bottom-4 left-6 flex items-end gap-2 leading-none">
        <span className="text-lg font-extrabold uppercase tracking-wider text-indigo">{phase.label.split(" ")[0]}</span>
        <span className="font-serif text-[4.5rem] font-bold leading-[0.8] text-[var(--accent)]">{i + 1}</span>
      </p>
      <span className="absolute -bottom-px -right-px h-24 w-24 rounded-br-[64px] border-b-4 border-r-4 border-[var(--accent)]" aria-hidden />
    </div>
  );
}

export function TransformationJourney() {
  return (
    <div>
      <div className="grid items-center gap-6 lg:grid-cols-[1fr_1.5fr_auto_1.5fr_1fr] lg:gap-5">
        <Person {...journey.start} />
        <Arrow className="mx-auto rotate-90 text-violet lg:hidden" size={28} />
        <PhaseCard phase={journey.phases[0]} i={0} />
        <Arrow className="mx-auto rotate-90 text-tangerine lg:rotate-0" size={34} />
        <PhaseCard phase={journey.phases[1]} i={1} />
        <Arrow className="mx-auto rotate-90 text-violet lg:hidden" size={28} />
        <Person {...journey.end} graduate />
      </div>
      <p className="mt-8 text-center text-base text-muted">* {journey.footnote}</p>
    </div>
  );
}
