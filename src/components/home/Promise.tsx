import Image from "next/image";
import { photos } from "@/images";
import Icon from "@/components/ui/Icon";
import { Container, Kicker } from "@/components/ui/primitives";

function FlowArrow() {
  return (
    <span className="flex h-14 items-center justify-center sm:h-auto sm:px-4" aria-hidden>
      <svg viewBox="0 0 120 24" className="h-auto w-12 rotate-90 sm:w-[1.6em] sm:rotate-0">
        <defs>
          <linearGradient id="flow" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="120" y2="0">
            <stop offset="0" stopColor="#8068e8" stopOpacity="0.2" />
            <stop offset="1" stopColor="#5a43c9" />
          </linearGradient>
        </defs>
        <path d="M4 12h104" stroke="url(#flow)" strokeWidth="5" strokeLinecap="round" />
        <path d="M100 3l14 9-14 9" fill="none" stroke="#5a43c9" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function Transition({ from, to }: { from: string; to: string }) {
  return (
    <span className="flex flex-col items-center sm:flex-row sm:justify-center">
      <span className="text-muted/70">{from}</span>
      <FlowArrow />
      <span className="text-gradient-deep pb-1">{to}</span>
    </span>
  );
}

function Chips({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-2">
      {items.map((t) => (
        <li
          key={t}
          className={
            dark
              ? "rounded-full bg-white/12 px-3.5 py-1.5 text-[0.95rem] text-white ring-1 ring-white/20 backdrop-blur"
              : "rounded-full bg-white px-3.5 py-1.5 text-[0.95rem] font-medium text-indigo ring-1 ring-violet/40"
          }
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

const formula = ["Knowledge", "Communication", "Behaviour", "Leadership"];

export default function OurPromise() {
  return (
    <section className="relative isolate overflow-hidden bg-white py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-40 -top-40 -z-10 h-[480px] w-[480px] rounded-full bg-violet-100 blur-[110px]" aria-hidden />
      <div className="pointer-events-none absolute -bottom-40 -right-32 -z-10 h-[420px] w-[420px] rounded-full bg-violet-50 blur-[100px]" aria-hidden />

      <Container>
        {/* Statement */}
        <div className="reveal mx-auto max-w-5xl text-center">
          <Kicker className="justify-center">Our promise</Kicker>
          <h2 className="mt-6 space-y-4 text-[clamp(2.1rem,4.6vw,3.6rem)] leading-[1.1] text-indigo sm:space-y-2">
            <Transition from="From Learning" to="to Earning." />
            <Transition from="From Potential" to="to Performance." />
          </h2>
          <p className="mx-auto mt-7 max-w-2xl text-xl leading-relaxed text-body">
            Qualifications open doors. What keeps them open is the ability to apply what you know, speak with clarity and work well with people.
            That is what we teach.
          </p>
        </div>

        {/* Bento */}
        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-3">
          {/* 01 — photo card */}
          <article className="reveal group relative isolate flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[28px] p-7 text-white sm:p-9 lg:col-span-2">
            <Image
              src={photos.classroomSeminar}
              alt=""
              fill
              quality={70}
              sizes="(min-width: 1024px) 60vw, 100vw"
              className="-z-20 object-cover object-[50%_30%] transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-indigo-950 via-indigo-950/80 to-indigo-950/30 sm:via-indigo-950/70 sm:to-indigo-950/5" aria-hidden />
            <span className="font-serif text-6xl font-semibold leading-none text-violet/90">01</span>
            <h3 className="mt-3 text-[clamp(1.8rem,3vw,2.4rem)] text-white">Learn with purpose</h3>
            <p className="mt-3 max-w-lg text-lg text-white/85">
              A structured curriculum with clear objectives, so every session moves you towards a defined outcome.
            </p>
            <Chips dark items={["Clear objectives", "Structured modules", "Measured progress"]} />
          </article>

          {/* 02 — dark gradient */}
          <article className="reveal relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-indigo-700 via-indigo to-indigo-950 p-7 text-white sm:p-9">
            <div className="absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full border-[28px] border-violet/10" aria-hidden />
            <div className="absolute -right-4 -top-4 -z-10 h-32 w-32 rounded-full border-[18px] border-violet/10" aria-hidden />
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet text-indigo shadow-[0_10px_30px_-10px_rgba(128,104,232,0.9)]">
              <Icon name="communication" />
            </span>
            <p className="mt-8 font-serif text-5xl font-semibold leading-none text-violet/90">02</p>
            <h3 className="mt-3 text-[1.9rem] text-white">Communicate with confidence</h3>
            <p className="mt-3 text-lg text-white/80">Speaking, writing and presenting — practised in a real classroom, with real listeners.</p>
          </article>

          {/* 03 — violet gradient */}
          <article className="reveal relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-violet-100 via-violet-50 to-white p-7 ring-1 ring-violet/30 sm:p-9">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo text-violet shadow-[0_10px_30px_-12px_rgba(41,38,95,0.8)]">
              <Icon name="leadership" />
            </span>
            <p className="mt-8 font-serif text-5xl font-semibold leading-none text-violet-700">03</p>
            <h3 className="mt-3 text-[1.9rem] text-indigo">Lead with impact</h3>
            <p className="mt-3 text-lg text-body">The judgement, behaviour and presence that turn knowledge into results at work.</p>
          </article>

          {/* Formula */}
          <article className="reveal relative overflow-hidden rounded-[28px] bg-paper p-7 ring-1 ring-line sm:p-9 lg:col-span-2">
            <p className="text-base font-semibold text-violet-700">The KTS formula</p>
            <h3 className="mt-2 text-[clamp(1.6rem,2.6vw,2.1rem)] text-indigo">Everything a professional needs, in one place.</h3>
            <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-3 text-lg font-semibold">
              {formula.map((f, i) => (
                <span key={f} className="contents">
                  <span className="rounded-xl bg-white px-4 py-2.5 text-indigo shadow-sm ring-1 ring-line">{f}</span>
                  <span className="text-2xl font-normal text-violet-700" aria-hidden>
                    {i < formula.length - 1 ? "+" : "="}
                  </span>
                </span>
              ))}
              <span className="btn-accent rounded-xl px-5 py-2.5">Workplace-ready you</span>
            </div>
          </article>
        </div>
      </Container>
    </section>
  );
}
