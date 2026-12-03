"use client";

import { useEffect, useId, useRef, type CSSProperties } from "react";
import { learningCycle } from "@/data/content";
import Icon, { type IconName } from "@/components/ui/Icon";
import { ButtonLink, Kicker, cx } from "@/components/ui/primitives";

const NUMERALS = ["I", "II", "III", "IV", "V"];
const ICONS: IconName[] = ["book", "layers", "bars", "refresh", "trend"];

/* Desktop staircase geometry (xl and up, where the container is always 1176px wide). */
const RISE = 120; // vertical distance between steps
const stairBox = (i: number): CSSProperties => {
  const left = 18 + i * 11.5; // % of width
  const right = 78 + i * 5.5; // % of width
  return { left: `${left}%`, width: `${right - left}%`, bottom: `${i * RISE}px` };
};

function Flag({ className }: { className?: string }) {
  // Unique per instance: the desktop copy is display:none on small screens,
  // and a gradient referenced from a hidden subtree does not paint.
  const fill = `flag-fill-${useId().replace(/:/g, "")}`;
  return (
    <div className={cx("pointer-events-none", className)} aria-hidden>
      <svg viewBox="0 0 90 100" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={fill} x1="0" x2="1">
            <stop offset="0" stopColor="#e2dcfd" />
            <stop offset="1" stopColor="#8068e8" />
          </linearGradient>
        </defs>
        <ellipse cx="14" cy="96" rx="16" ry="4" fill="rgba(185,171,245,0.55)" />
        <rect x="11" y="6" width="5" height="90" rx="2.5" fill="#e2dcfd" />
        <circle cx="13.5" cy="6" r="5" fill="#f4f1fe" />
        <path className="flag-wave" d="M16 12 C 40 6, 52 22, 86 16 L 70 32 L 86 48 C 52 54, 40 38, 16 44 Z" fill={`url(#${fill})`} />
      </svg>
    </div>
  );
}

function Step({ i, compact = false }: { i: number; compact?: boolean }) {
  const s = learningCycle[i];
  return (
    <div className="stair-inner group h-full">
      <div className="stair-top" aria-hidden />
      <div className={cx("stair-front flex h-full items-center", compact ? "gap-4 px-5 py-4 sm:gap-5 sm:px-6" : "gap-5 px-7")}>
        <Icon name={ICONS[i]} size={compact ? 30 : 40} className={cx("text-violet-300", compact && "hidden sm:block")} />
        <span className={cx("shrink-0 border-white/15 font-serif font-semibold text-violet", compact ? "w-11 text-[1.9rem] sm:border-l sm:pl-5" : "w-16 border-x px-0 text-center text-[2.6rem]")}>
          {NUMERALS[i]}
        </span>
        <div className="min-w-0">
          <h3 className={cx("leading-tight text-white", compact ? "text-[1.45rem]" : "text-[1.7rem]")}>{s.step}</h3>
          <p className={cx("mt-1 text-white/80", compact ? "text-[1rem] leading-snug" : "text-[1.02rem] leading-snug")}>{s.body}</p>
        </div>
      </div>
    </div>
  );
}

export default function ApproachStairs() {
  const ref = useRef<HTMLDivElement>(null);

  // Arm the entrance animation only with JS and when motion is welcome, so the
  // steps are always visible otherwise. State lives on the DOM node.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.armed = "true";
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.dataset.in = "true";
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const heading = (
    <>
      <Kicker dark>Our approach</Kicker>
      <h2 className="mt-4 text-[clamp(2.1rem,3.8vw,3.1rem)] leading-[1.1] text-white">
        Every skill is learned the same way: <span className="text-gradient">by doing it.</span>
      </h2>
      <p className="mt-5 text-xl leading-relaxed text-white/80">A simple, practical five-step learning path that builds real, lasting skills.</p>
      <ButtonLink href="/our-approach" variant="accent" className="mt-8">
        See how we teach
      </ButtonLink>
    </>
  );

  return (
    <div ref={ref} className="stairs">
      {/* ---------- Desktop: the staircase ---------- */}
      <div className="relative hidden h-[700px] xl:block">
        <div className="absolute left-0 top-0 z-10 w-[36%]">{heading}</div>

        {/* Floor glow under the first step */}
        <div className="absolute -bottom-3 left-[12%] h-8 w-[62%] rounded-full bg-violet/40 blur-2xl" aria-hidden />

        {/* Rising arrow */}
        <svg className="stair-arrow absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1176 700" aria-hidden>
          <defs>
            <linearGradient id="arrow-grad" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0" stopColor="#8068e8" stopOpacity="0" />
              <stop offset="0.45" stopColor="#8068e8" stopOpacity="0.7" />
              <stop offset="1" stopColor="#e2dcfd" />
            </linearGradient>
            <filter id="arrow-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="4" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path className="arrow-line" d="M 240 430 C 380 400, 450 260, 680 50" fill="none" stroke="url(#arrow-grad)" strokeWidth="9" strokeLinecap="round" filter="url(#arrow-glow)" pathLength="1" />
          <path className="arrow-head" d="M 652 54 L 680 50 L 674 77" fill="none" stroke="#e2dcfd" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" filter="url(#arrow-glow)" />
        </svg>

        {/* Steps — rendered bottom (I) to top (V); lower steps sit in front. */}
        {learningCycle.map((s, i) => (
          <div key={s.step} className="stair absolute h-[100px]" style={{ ...stairBox(i), zIndex: 10 - i, ["--i" as string]: i }}>
            <Step i={i} />
          </div>
        ))}

        <Flag className="stair-flag absolute right-[2%] top-0 h-[96px] w-[86px]" />
      </div>

      {/* ---------- Phones & tablets: stacked climb (I at the bottom, V at the top) ---------- */}
      <div className="xl:hidden">
        <div className="max-w-2xl">{heading}</div>

        <ol className="relative mt-14 flex flex-col-reverse gap-6 pt-20">
          {learningCycle.map((s, i) => (
            <li
              key={s.step}
              className="stair relative"
              style={{ marginLeft: `${i * 3.5}%`, marginRight: `${(4 - i) * 1.5}%`, ["--i" as string]: i }}
            >
              <Step i={i} compact />
              {i === 0 ? (
                <span className="absolute -bottom-4 left-5 rounded-full bg-violet px-3 py-0.5 text-[0.85rem] font-semibold text-indigo shadow-[0_6px_20px_-6px_rgba(128,104,232,0.9)]">
                  Start here
                </span>
              ) : null}
            </li>
          ))}
          <Flag className="stair-flag absolute right-[4%] top-0 h-[78px] w-[70px]" />
        </ol>
        <div className="mx-auto mt-2 h-6 w-[80%] rounded-full bg-violet/30 blur-2xl" aria-hidden />
      </div>
    </div>
  );
}
