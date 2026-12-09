import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { audiences, differentiators } from "@/data/content";
import { addOnProgrammes, catalogueProgrammes, pathways, pathwayProgrammes, programmeHref } from "@/data/programmes";
import Hero from "@/components/home/Hero";
import ApproachStairs from "@/components/home/ApproachStairs";
import OurPromise from "@/components/home/Promise";
import ModuleCard from "@/components/sections/ModuleCard";
import CtaBand from "@/components/sections/CtaBand";
import People from "@/components/sections/People";
import Icon from "@/components/ui/Icon";
import { Arrow, ButtonLink, Container, Section, SectionHeading, TextLink, cx } from "@/components/ui/primitives";

export default function HomePage() {
  const careerStageCount = pathways.reduce((n, pw) => n + pathwayProgrammes(pw).length, 0);
  return (
    <>
      <Hero />
      <OurPromise />

      {/* ---------------- Programmes ---------------- */}
      <Section tone="light">
        <Container>
          <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              kicker={`Our courses in ${site.location.city}`}
              title={
                <>
                  Your programme, <span className="text-gradient-deep">plus the finishing touch.</span>
                </>
              }
              lede="Choose a career-stage programme in SAP or technology. Finishing school courses in communication, soft skills, leadership and career readiness come with it, free."
            />
            <TextLink href="/courses" className="shrink-0">
              Explore all courses
            </TextLink>
          </div>

          {/* Career-stage: indigo colour block */}
          <div className="reveal ring-motif relative mt-12 overflow-hidden rounded-[36px] bg-indigo p-6 text-white sm:p-10 lg:p-12">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="inline-flex rounded-full bg-sun px-3.5 py-1 text-sm font-bold uppercase tracking-[0.12em] text-ink">By career stage</p>
                <h3 className="mt-5 text-[clamp(1.8rem,3vw,2.4rem)] text-white">{careerStageCount} SAP &amp; technology programmes</h3>
                <p className="mt-4 text-lg text-white/80">
                  Selection, structured training and a phased transformation journey — from domain knowledge to Transformation Specialist.
                </p>
                <ButtonLink href="/courses#career-stage" variant="accent" className="mt-8">
                  View career-stage programmes
                </ButtonLink>
              </div>
              <div className="grid gap-4 sm:grid-cols-3 lg:col-span-8">
                {pathways.map((pw, i) => {
                  const accent = (["violet", "tangerine", "sun"] as const)[i];
                  return (
                    <div key={pw.slug} className={cx(`accent-${accent}`, "flex flex-col rounded-[24px] bg-white p-6 text-ink")}>
                      <span className="h-1.5 w-12 rounded-full bg-[var(--accent)]" aria-hidden />
                      <Link href={`/courses#${pw.slug}`} className="mt-4 font-serif text-[1.3rem] font-semibold leading-tight text-indigo hover:text-[var(--accent-ink)]">
                        {pw.label}
                      </Link>
                      <ul className="mt-4 flex-1 space-y-1">
                        {pathwayProgrammes(pw).map((p) => (
                          <li key={p.slug}>
                            <Link href={programmeHref(p)} className="group flex items-center justify-between gap-2 rounded-lg py-1.5 text-body hover:text-indigo">
                              {p.navLabel}
                              <Arrow size={16} className="shrink-0 text-[var(--accent-ink)] opacity-60 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* "+" joins the career-stage block to the finishing school add-ons included free with it */}
          <div className="relative z-10 -mt-7 flex justify-center" aria-hidden>
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-tangerine text-3xl font-bold leading-none text-ink ring-8 ring-paper">+</span>
          </div>

          {/* Finishing school add-ons */}
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-center gap-4">
              <span className="h-[3px] w-10 rounded-full bg-tangerine" aria-hidden />
              <h3 className="font-sans text-lg font-bold uppercase tracking-[0.14em] text-indigo">
                Free finishing school add-ons · {addOnProgrammes.length}
              </h3>
            </div>
            <p className="text-body sm:text-right">Included free with every career-stage programme.</p>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {catalogueProgrammes.map((p) => (
              <ModuleCard key={p.slug} programme={p} className="reveal" />
            ))}
            <div className="reveal relative flex flex-col overflow-hidden rounded-2xl bg-sun p-7 text-ink">
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-tangerine/40 blur-2xl" aria-hidden />
              <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-sun">
                <Icon name="chat" size={22} />
              </span>
              <h3 className="relative mt-4 text-[1.5rem] text-ink">Course fees</h3>
              <p className="relative mt-3 flex-1 text-ink/80">Fees vary by course and batch. Contact us and we&apos;ll share current fees and batch dates.</p>
              <ButtonLink href="/contact" variant="primary" className="relative mt-6 self-start">
                Contact us for fees
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------- Who we serve ---------------- */}
      <Section tone="white">
        <Container>
          <SectionHeading
            kicker="Who we serve"
            title={
              <>
                Programmes for every <span className="text-gradient-deep">stage of your career.</span>
              </>
            }
            className="reveal"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <Link
                key={a.id}
                href={`/who-we-serve#${a.id}`}
                className={cx(`accent-${a.accent}`, "reveal group relative isolate flex min-h-[430px] flex-col overflow-hidden rounded-[28px] p-6 text-white")}
              >
                <Image
                  src={a.image}
                  alt={a.imageAlt}
                  fill
                  quality={70}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="-z-20 object-cover object-[50%_25%] transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-indigo-950 via-indigo-950/55 to-transparent" aria-hidden />
                <span className="absolute inset-x-0 top-0 h-2 bg-[var(--accent)]" aria-hidden />
                <span className="absolute left-6 top-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-on)]">
                  <Icon name={a.icon} size={22} />
                </span>
                <div className="mt-auto">
                  <h3 className="min-h-[76px] text-[1.6rem] leading-tight text-white">{a.title}</h3>
                  <p className="mt-1 min-h-[52px] text-white/85">{a.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-2 font-semibold text-sun">
                    Find your programme <Arrow className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------------- Why KTS: full-bleed gradient band ---------------- */}
      <section className="band-gradient relative isolate overflow-hidden py-20 text-white lg:py-28">
        <div className="dot-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <Container>
          <SectionHeading
            dark
            center
            kicker="Why KTS"
            title={
              <>
                What makes learning at KTS <span className="text-gradient">different.</span>
              </>
            }
            lede="Six reasons professionals choose to learn with us."
            className="reveal"
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((d, i) => (
              <div key={d.title} className="glass-card reveal relative rounded-[24px] p-7 transition-colors duration-300 hover:bg-white/[0.12]">
                <span className="absolute right-6 top-4 text-[2.6rem] font-extrabold leading-none text-white/10">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sun text-ink shadow-[0_12px_30px_-10px_rgba(243,201,107,0.8)]">
                  <Icon name={d.icon} size={26} />
                </span>
                <h3 className="mt-5 text-[1.3rem] text-white">{d.title}</h3>
                <p className="mt-2 text-white/75">{d.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------- People ---------------- */}
      <People compact />

      {/* ---------------- Our approach ---------------- */}
      <section className="hero-bg relative isolate overflow-hidden py-20 text-white lg:py-28">
        <div className="dot-grid pointer-events-none absolute inset-0 -z-10" aria-hidden />
        <Container>
          <ApproachStairs />
        </Container>
      </section>

      {/* ---------------- Recognition strip ---------------- */}
      <section className="border-y border-line bg-sun-50 py-10">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo text-sun">
              <Icon name="shield" size={28} />
            </span>
            <div>
              <p className="font-serif text-[1.4rem] font-semibold text-indigo">Recognised by the Government of India</p>
              <p className="text-body">A DPIIT-recognised startup and a registered MSME (Udyam).</p>
            </div>
          </div>
          <TextLink href="/about#recognition">View details</TextLink>
        </Container>
      </section>

      <CtaBand
        title="Ready to take the next step?"
        body="Send a short enquiry. A learning counsellor will call you, answer your questions and share the current schedule and fees."
        label="Enquire now"
      />
    </>
  );
}
