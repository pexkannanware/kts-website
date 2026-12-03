"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import BrandMark from "./BrandMark";
import type { CourseMenu } from "@/data/courseMenu";
import { contactNav, mainNav } from "@/data/navigation";
import Icon from "@/components/ui/Icon";
import { Arrow, Check, cx } from "@/components/ui/primitives";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function Chevron({ open, className }: { open: boolean; className?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden className={cx("transition-transform duration-300", open && "rotate-180", className)}>
      <path d="M3 5.25 7 9.25l4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const FEES_HREF = "/contact#enquire";

/** The "+" that joins career-stage programmes and the finishing school add-ons included free with them. */
/**
 * The finishing school add-ons, shown attached to the career-stage programmes
 * they come free with.
 */
function AddOnsPanel({
  addOns,
  pathname,
  compact = false,
  className,
}: {
  addOns: { label: string; href: string }[];
  pathname: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div className={cx("rounded-2xl bg-tangerine-50 ring-1 ring-tangerine-100", compact ? "p-4" : "p-5", className)}>
      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="rounded-full bg-tangerine px-2.5 py-0.5 text-[0.75rem] font-extrabold tracking-[0.12em] text-ink">FREE</span>
        <span className="font-semibold text-indigo">Finishing school add-ons</span>
        <span className="text-[0.95rem] text-body">included with every programme{compact ? "" : " above"}</span>
      </p>
      <ul className={cx("mt-3 grid gap-2", compact ? "grid-cols-1" : "grid-cols-2 xl:grid-cols-4")}>
        {addOns.map((c) => (
          <li key={c.href}>
            <Link
              href={c.href}
              aria-current={pathname === c.href ? "page" : undefined}
              className={cx(
                "flex h-full items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-[0.98rem] leading-snug ring-1 transition-colors",
                pathname === c.href ? "font-semibold text-violet-700 ring-violet" : "text-indigo ring-tangerine-100 hover:ring-tangerine",
              )}
            >
              <Check className="shrink-0 text-tangerine-700" />
              {c.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header({ phone, email, courseMenu }: { phone?: string; email?: string; courseMenu: CourseMenu }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false); // mobile menu
  const [coursesOpen, setCoursesOpen] = useState(false); // desktop dropdown
  const [mobileCourses, setMobileCourses] = useState(false); // mobile accordion
  const [lastPath, setLastPath] = useState(pathname);
  const closeTimer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);
  const barRef = useRef<HTMLDivElement>(null);

  // Close every menu whenever the route changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setCoursesOpen(false);
    setMobileCourses(false);
  }

  // Mouse users get hover-to-open; everyone can click or tap "Courses".
  const keepOpen = () => window.clearTimeout(closeTimer.current);
  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    keepOpen();
    setCoursesOpen((v) => {
      if (!v) hoverOpenedAt.current = Date.now();
      return true;
    });
  };
  const hoverClose = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    keepOpen();
    closeTimer.current = window.setTimeout(() => setCoursesOpen(false), 220);
  };
  const toggleCourses = () => {
    keepOpen();
    // A click right after hover opened the menu should not immediately close it.
    const justHovered = Date.now() - hoverOpenedAt.current < 600;
    setCoursesOpen((v) => (v && !justHovered ? false : true));
  };

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!coursesOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCoursesOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) setCoursesOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [coursesOpen]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={cx("sticky top-0 z-50", open && "flex h-dvh flex-col")}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-indigo"
      >
        Skip to content
      </a>

      {/* Main bar */}
      <div ref={barRef} className="relative border-b border-white/10 bg-indigo shadow-[0_10px_30px_-20px_rgba(21,19,47,0.8)]">
        <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[84px]">
          <Link href="/" className="shrink-0" aria-label="KTS Finishing School — home">
            <BrandMark light variant="stacked" priority />
          </Link>

          <nav aria-label="Main" className="hidden h-full lg:block">
            <ul className="flex h-full items-center gap-0.5 xl:gap-1">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                const isCourses = item.href === "/courses";
                const linkCls = cx(
                  "relative whitespace-nowrap rounded-lg px-2 py-2 text-[0.98rem] font-medium transition-colors xl:px-2.5 xl:text-[1rem]",
                  active ? "text-sun" : isCourses && coursesOpen ? "text-white" : "text-white/85 hover:bg-white/10 hover:text-white",
                );
                const underline = active ? <span className="absolute inset-x-2 -bottom-0.5 h-[3px] rounded-full bg-sun xl:inset-x-2.5" aria-hidden /> : null;

                if (isCourses) {
                  return (
                    <li key={item.href} className="flex h-full items-center" onPointerEnter={hoverOpen} onPointerLeave={hoverClose}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cx(linkCls, "pr-1 xl:pr-1")}
                      >
                        {item.short}
                        {underline}
                      </Link>
                      <button
                        type="button"
                        onClick={toggleCourses}
                        aria-expanded={coursesOpen}
                        aria-controls="courses-menu"
                        aria-label={coursesOpen ? "Hide course list" : "Show course list"}
                        className={cx(
                          "flex h-9 w-8 items-center justify-center rounded-lg transition-colors",
                          coursesOpen ? "bg-white/15 text-sun" : "text-white/70 hover:bg-white/10 hover:text-white",
                        )}
                      >
                        <Chevron open={coursesOpen} />
                      </button>
                    </li>
                  );
                }
                return (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={active ? "page" : undefined} className={linkCls}>
                      {"short" in item ? item.short : item.label}
                      {underline}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href={contactNav.href}
              className={cx(
                "btn hidden min-h-12 items-center gap-2 whitespace-nowrap rounded-full px-6 font-bold sm:inline-flex",
                isActive(pathname, contactNav.href) ? "btn-accent" : "btn-violet",
              )}
            >
              <span className="xl:hidden">{contactNav.short}</span>
              <span className="hidden xl:inline">{contactNav.label}</span>
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full border-2 border-white/25 px-5 font-semibold text-white lg:hidden"
            >
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden>
                {open ? (
                  <path d="M5 5l12 12M17 5 5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                ) : (
                  <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                )}
              </svg>
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        {/* ---------- Desktop Courses dropdown ---------- */}
        <div
          id="courses-menu"
          hidden={!coursesOpen}
          onPointerEnter={(e) => e.pointerType === "mouse" && keepOpen()}
          onPointerLeave={hoverClose}
          onClick={(e) => (e.target as HTMLElement).closest("a") && setCoursesOpen(false)}
          className="dropdown-in absolute inset-x-0 top-full hidden border-b border-line bg-white shadow-[0_40px_80px_-40px_rgba(41,38,95,0.45)] lg:block"
        >
          <div className="mx-auto grid max-w-[1240px] grid-cols-12 gap-8 px-8 py-9 xl:gap-10">
            {/* Career-stage programmes, with the add-ons they include attached underneath */}
            <div className="col-span-9">
              <p className="text-[0.9rem] font-semibold uppercase tracking-[0.18em] text-muted">By career stage</p>
              <div className="mt-5 grid grid-cols-3 gap-6">
                {courseMenu.careerStage.map((group) => (
                  <div key={group.href}>
                    <Link href={group.href} className="group inline-flex items-center gap-2 font-serif text-[1.15rem] font-semibold leading-tight text-indigo hover:text-violet-700">
                      {group.label}
                      <Arrow size={16} className="shrink-0 text-violet-700 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <ul className="mt-3 space-y-0.5 border-l-2 border-violet/40 pl-4">
                      {group.items.map((it) => (
                        <li key={it.href}>
                          <Link
                            href={it.href}
                            aria-current={pathname === it.href ? "page" : undefined}
                            className={cx(
                              "block rounded-md py-1.5 text-[1.02rem] leading-snug transition-colors",
                              pathname === it.href ? "font-semibold text-violet-700" : "text-body hover:text-indigo",
                            )}
                          >
                            {it.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <AddOnsPanel addOns={courseMenu.addOns} pathname={pathname} className="mt-7" />
            </div>

            {/* Signature programme + fees */}
            <div className="col-span-3 space-y-4">
              <Link
                href={courseMenu.signature.href}
                aria-current={pathname === courseMenu.signature.href ? "page" : undefined}
                className="group block rounded-2xl bg-violet-50 p-5 ring-1 ring-violet-100 transition-colors hover:ring-violet"
              >
                <span className="text-[0.78rem] font-bold uppercase tracking-[0.16em] text-violet-700">Signature programme</span>
                <span className="mt-1 flex items-center justify-between gap-2 font-serif text-[1.12rem] font-semibold leading-tight text-indigo">
                  {courseMenu.signature.label}
                  <Arrow size={16} className="shrink-0 text-violet-700 transition-transform group-hover:translate-x-1" />
                </span>
                <span className="mt-1.5 block text-[0.95rem] leading-snug text-body">{courseMenu.signature.blurb}</span>
              </Link>
              <div className="ring-motif relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-700 via-indigo to-indigo-950 p-5 text-white">
                <p className="font-serif text-xl font-semibold">Course fees</p>
                <p className="mt-1.5 text-[0.95rem] leading-snug text-white/80">Fees vary by course and batch. Contact us for current fees and dates.</p>
                <Link href={FEES_HREF} className="btn btn-accent mt-4 flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl px-3 text-base font-semibold">
                  Contact us for fees
                </Link>
                {phone ? (
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="mt-3 flex items-center gap-2 text-white/85 hover:text-white">
                    <Icon name="phone" size={18} className="text-violet" /> {phone}
                  </a>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Mobile / tablet menu ---------- */}
      <div
        id="mobile-menu"
        hidden={!open}
        onClick={(e) => (e.target as HTMLElement).closest("a") && setOpen(false)}
        className="min-h-0 flex-1 overflow-y-auto bg-white lg:hidden"
      >
        <nav aria-label="Main" className="mx-auto max-w-[1240px] px-5 py-6 sm:px-8">
          <ul className="divide-y divide-line border-y border-line">
            {[...mainNav, contactNav].map((item) => {
              const active = isActive(pathname, item.href);
              if (item.href === "/courses") {
                return (
                  <li key={item.href}>
                    {/* The whole row toggles the course list; only the word "Courses" navigates. */}
                    <div className="relative flex items-center">
                      <button
                        type="button"
                        onClick={() => setMobileCourses((v) => !v)}
                        aria-expanded={mobileCourses}
                        aria-controls="mobile-courses"
                        aria-label={mobileCourses ? "Hide course list" : "Show course list"}
                        className="absolute inset-0 flex items-center justify-end"
                      >
                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-50 text-indigo">
                          <Chevron open={mobileCourses} />
                        </span>
                      </button>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cx("relative z-10 inline-block py-4 pr-2 text-xl font-medium", active ? "text-violet-700" : "text-indigo")}
                      >
                        {item.short}
                      </Link>
                    </div>
                    <div id="mobile-courses" hidden={!mobileCourses} className="pb-6">
                      <p className="mt-1 text-[0.85rem] font-semibold uppercase tracking-[0.16em] text-muted">By career stage</p>
                      <div className="mt-3 space-y-5">
                        {courseMenu.careerStage.map((group) => (
                          <div key={group.href}>
                            <Link href={group.href} className="inline-flex items-center gap-2 font-serif text-lg font-semibold text-indigo">
                              {group.label} <Arrow size={16} className="text-violet-700" />
                            </Link>
                            <ul className="mt-2 border-l-2 border-violet/40 pl-4">
                              {group.items.map((it) => (
                                <li key={it.href}>
                                  <Link href={it.href} className="block py-2 text-[1.05rem] text-body">
                                    {it.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      <AddOnsPanel addOns={courseMenu.addOns} pathname={pathname} compact className="mt-6" />
                      <Link href={courseMenu.signature.href} className="mt-4 block rounded-2xl bg-violet-50 p-4 ring-1 ring-violet-100">
                        <span className="text-[0.78rem] font-bold uppercase tracking-[0.16em] text-violet-700">Signature programme</span>
                        <span className="mt-1 block font-serif text-lg font-semibold text-indigo">{courseMenu.signature.label}</span>
                        <span className="mt-1 block text-[0.95rem] text-body">{courseMenu.signature.blurb}</span>
                      </Link>
                      <div className="mt-6 rounded-2xl bg-violet-50 p-5">
                        <p className="font-semibold text-indigo">Course fees</p>
                        <p className="mt-1 text-body">Fees vary by course and batch.</p>
                        <Link href={FEES_HREF} className="mt-3 inline-flex items-center gap-2 font-semibold text-violet-700 underline underline-offset-4">
                          Contact us for fees <Arrow size={16} />
                        </Link>
                      </div>
                    </div>
                  </li>
                );
              }
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cx("flex items-center justify-between py-4 text-xl font-medium", active ? "text-violet-700" : "text-indigo")}
                  >
                    {item.label}
                    <Arrow className={active ? "text-violet-700" : "text-muted"} />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 grid gap-3">
            <Link href={contactNav.href} className="btn btn-indigo flex min-h-14 items-center justify-center rounded-xl text-lg font-semibold">
              Enquire now
            </Link>
            {phone ? (
              <a
                href={`tel:${phone.replace(/\s/g, "")}`}
                className="flex min-h-14 items-center justify-center gap-2 rounded-xl border-2 border-indigo/20 text-lg font-semibold text-indigo"
              >
                <Icon name="phone" size={20} /> Call {phone}
              </a>
            ) : null}
            {email ? (
              <a
                href={`mailto:${email}`}
                className="flex min-h-14 items-center justify-center gap-2 break-all rounded-full border-2 border-indigo/20 px-4 text-lg font-semibold text-indigo"
              >
                <Icon name="mail" size={20} /> {email}
              </a>
            ) : null}
          </div>
        </nav>
      </div>
    </header>
  );
}
