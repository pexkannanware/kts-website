import Image from "next/image";
import type { CSSProperties } from "react";
import { addOnProgrammes, pathways, programmes } from "@/data/programmes";
import { brand, cutouts } from "@/images";
import Icon from "@/components/ui/Icon";
import { ButtonLink, Container, Kicker } from "@/components/ui/primitives";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function RotatingBadge({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="relative h-full w-full rounded-full bg-white shadow-[0_20px_50px_-15px_rgba(41,38,95,0.55)]">
        <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 h-full w-full text-indigo" aria-hidden>
          <defs>
            <path id="badge-circle" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0" />
          </defs>
          <text fontSize="8.4" fontWeight="700" fill="currentColor" style={{ fontFamily: "var(--font-sans)" }}>
            <textPath href="#badge-circle" textLength="292" lengthAdjust="spacing">
              BUILDING SKILLS • SHAPING PROFESSIONALS •
            </textPath>
          </text>
        </svg>
        <div className="absolute inset-[24%] flex items-center justify-center rounded-full bg-violet-50">
          <Image src={brand.shield} alt="" width={56} height={64} className="h-[66%] w-auto" />
        </div>
      </div>
    </div>
  );
}

/** Small dot grid used as a decorative accent. */
function Dots({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {Array.from({ length: 36 }, (_, i) => (
        <circle key={i} cx={8 + (i % 6) * 17} cy={8 + Math.floor(i / 6) * 17} r="3" fill="currentColor" />
      ))}
    </svg>
  );
}

export default function Hero() {
  const stats = [
    { value: `${programmes.length}`, label: "Courses" },
    { value: `${pathways.length}`, label: "Career pathways" },
    { value: `${addOnProgrammes.length}`, label: "Free add-ons" },
  ];
  const ticker = programmes.map((p) => p.navLabel);

  return (
    <section className="hero-light relative isolate overflow-hidden">
      <Dots className="pointer-events-none absolute left-4 top-10 -z-10 hidden h-28 w-28 text-violet/25 lg:block" />

      <Container className="grid items-center gap-10 pt-10 sm:pt-14 lg:grid-cols-12 lg:gap-6 lg:pt-16">
        {/* Copy */}
        <div className="pb-4 lg:col-span-7 lg:pb-20">
          <div className="rise" style={delay(0)}>
            <Kicker>
              <span className="sm:hidden">KTS Finishing School · Chennai</span>
              <span className="hidden sm:inline">KTS · Professional Finishing School in Chennai</span>
            </Kicker>
          </div>

          <h1 className="mt-6 text-[clamp(2.7rem,7vw,4.8rem)] font-extrabold leading-[1.04] text-indigo">
            <span className="rise block" style={delay(100)}>
              Your Skills.
            </span>
            <span className="rise block" style={delay(200)}>
              Your Growth.
            </span>
            <span className="rise block pb-1" style={delay(300)}>
              <span className="text-gradient-deep">Your Future.</span>
            </span>
          </h1>

          <p className="rise mt-6 max-w-xl text-xl leading-relaxed text-body" style={delay(420)}>
            In-person classroom training in Chennai: SAP and technology programmes for every career stage, with free add-ons in
            communication, soft skills, leadership and career readiness.
          </p>

          <div className="rise mt-8 flex flex-col gap-4 sm:flex-row" style={delay(520)}>
            <ButtonLink href="/courses" className="text-lg">
              Explore Programmes
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" className="text-lg">
              Enquire now
            </ButtonLink>
          </div>

          <dl className="rise mt-10 grid max-w-xl grid-cols-3 gap-3 sm:gap-4" style={delay(640)}>
            {stats.map((s) => (
              <div key={s.label} className="module-card flex flex-col-reverse items-center rounded-2xl px-3 py-5 text-center">
                <dt className="mt-1 text-[0.95rem] font-medium text-white/85">{s.label}</dt>
                <dd className="text-[2.2rem] font-extrabold leading-none text-sun sm:text-[2.6rem]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Visual: cut-out professional standing inside a gradient disc.
            Below the disc's centre the photo is clipped to the circle, so the
            photo's cropped bottom edge is never visible; the head rises above. */}
        <div className="rise relative mx-auto aspect-[4/5] w-full max-w-[380px] self-end sm:max-w-[440px] lg:col-span-5 lg:max-w-[480px]" style={delay(250)}>
          <div className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-[radial-gradient(circle_at_30%_25%,#9b87f5_0%,#6d55e6_42%,#29265f_100%)] shadow-[0_40px_80px_-40px_rgba(41,38,95,0.7)]" aria-hidden />
          <div className="absolute -inset-x-[5%] -bottom-[4%] aspect-square rounded-full border-2 border-dashed border-sun/80" aria-hidden />
          <Dots className="absolute -right-2 top-[8%] h-24 w-24 text-sun" />

          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage:
                "radial-gradient(circle closest-side at 50% 60%, #000 99.4%, transparent 100%), linear-gradient(to bottom, #000 60%, transparent 60%)",
              maskImage:
                "radial-gradient(circle closest-side at 50% 60%, #000 99.4%, transparent 100%), linear-gradient(to bottom, #000 60%, transparent 60%)",
            }}
          >
            <Image
              src={cutouts.heroProfessional}
              alt="A smiling young professional in a suit"
              priority
              sizes="(min-width: 1024px) 30vw, 70vw"
              className="absolute bottom-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2 object-contain"
            />
          </div>

          {/* Floating cards */}
          <div className="float-slow absolute -left-2 top-[46%] flex sm:-left-8 sm:top-[40%] items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-[0_20px_40px_-18px_rgba(41,38,95,0.5)]" style={delay(0)}>
            <span className="accent-violet icon-grad flex h-11 w-11 items-center justify-center rounded-xl">
              <Icon name="simulation" size={22} />
            </span>
            <span className="leading-tight">
              <span className="block font-bold text-indigo">Practice-first</span>
              <span className="block text-[0.85rem] text-muted">Simulations · Projects</span>
            </span>
          </div>
          <div className="float-slow absolute -right-2 bottom-[8%] flex sm:-right-6 sm:bottom-[10%] items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-[0_20px_40px_-18px_rgba(41,38,95,0.5)]" style={delay(1500)}>
            <span className="accent-sun icon-grad flex h-11 w-11 items-center justify-center rounded-xl">
              <Icon name="shield" size={22} />
            </span>
            <span className="leading-tight">
              <span className="block font-bold text-indigo">Govt. recognised</span>
              <span className="block text-[0.85rem] text-muted">DPIIT · MSME</span>
            </span>
          </div>

          <RotatingBadge className="absolute -left-[4%] top-[12%] hidden h-[104px] w-[104px] sm:block" />
        </div>
      </Container>

      {/* Course ticker */}
      <div className="relative bg-indigo py-4" aria-label="Courses">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-indigo to-transparent" aria-hidden />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-indigo to-transparent" aria-hidden />
        <div className="marquee flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {ticker.map((t) => (
                <li key={t} className="flex items-center gap-6 pr-6 text-lg font-semibold text-white/90">
                  {t}
                  <span className="h-2 w-2 rotate-45 bg-sun" aria-hidden />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
