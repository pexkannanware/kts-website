import Image from "next/image";
import Link from "next/link";
import { audiences } from "@/data/content";
import { addOnProgrammes, getProgramme, programmeHref } from "@/data/programmes";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import Icon from "@/components/ui/Icon";
import { Arrow, ButtonLink, Check, Container, cx } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Courses for Freshers, Professionals & Women Restarting Careers in Chennai",
  description:
    "KTS programmes in Chennai for fresh graduates, experienced professionals, women returning to work after a career break, and corporate teams.",
  path: "/who-we-serve",
  keywords: ["courses for freshers in Chennai", "career change course Chennai", "career restart programme for women Chennai", "corporate training Chennai"],
});

function ProgrammeLinks({ slugs, addOn = false }: { slugs: string[]; addOn?: boolean }) {
  const items = slugs.map(getProgramme).filter((p) => p !== undefined);
  return (
    <ul className="mt-4 divide-y divide-line overflow-hidden rounded-2xl bg-white ring-1 ring-line">
      {items.map((p) => (
        <li key={p.slug}>
          <Link href={programmeHref(p)} className="group flex items-center justify-between gap-4 px-5 py-4 hover:bg-[var(--accent-soft)]">
            <span className="flex items-start gap-3">
              {addOn ? (
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-tangerine-100 font-bold leading-none text-tangerine-700" aria-hidden>
                  +
                </span>
              ) : null}
              <span>
              <span className="block font-semibold text-indigo">{p.navLabel}</span>
              <span className="block text-base text-muted">{p.headline}</span>
              </span>
            </span>
            <Arrow className="shrink-0 text-[var(--accent-ink)] transition-transform group-hover:translate-x-1" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Who We Serve" }]}
        kicker="Who We Serve"
        title="Wherever you are in your career, there is a place for you at KTS."
        path="/who-we-serve"
        lede="Choose the description that fits you best to see how we can help in Chennai, which programmes we recommend and the finishing school add-ons included free with them."
      >
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {audiences.map((a) => (
            <li key={a.id} className={`accent-${a.accent}`}>
              <a
                href={`#${a.id}`}
                className="flex min-h-16 items-center gap-3 rounded-xl bg-white/10 px-4 py-3 font-semibold text-white ring-1 ring-white/20 transition-colors hover:bg-white hover:text-indigo"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-on)]">
                  <Icon name={a.icon} size={20} />
                </span>
                {a.title}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {audiences.map((a, i) => {
        const enquireHref = `/contact?profile=${a.profile}#enquire`;
        const isCorporate = a.id === "corporate";
        const flip = i % 2 === 1;
        return (
          <section key={a.id} id={a.id} className={cx(`accent-${a.accent}`, "py-16 lg:py-24", i % 2 === 0 ? "bg-paper" : "bg-white")}>
            <Container>
              <div className="grid overflow-hidden rounded-[36px] bg-[var(--accent-soft)] ring-1 ring-line lg:grid-cols-12">
                {/* Image with accent block */}
                <div className={cx("relative min-h-[300px] lg:col-span-5", flip && "lg:order-2")}>
                  <Image src={a.image} alt={a.imageAlt} fill quality={70} sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-[50%_25%]" />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/70 via-transparent to-transparent" aria-hidden />
                  <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)] text-[var(--accent-on)]">
                      <Icon name={a.icon} size={24} />
                    </span>
                    <span className="font-serif text-2xl font-semibold text-white">{a.title}</span>
                  </div>
                </div>

                {/* Copy */}
                <div className={cx("p-7 sm:p-10 lg:col-span-7 lg:p-12", flip && "lg:order-1")}>
                  <p className="flex items-center gap-3 text-base font-bold text-[var(--accent-ink)]">
                    <span className="h-[3px] w-10 rounded-full bg-[var(--accent)]" aria-hidden />
                    {String(i + 1).padStart(2, "0")} · {a.title}
                  </p>
                  <h2 className="mt-4 text-[clamp(1.9rem,3.2vw,2.6rem)] text-indigo">{a.tagline}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-body">{a.intro}</p>

                  <div className="mt-8 grid gap-8 md:grid-cols-2">
                    <div>
                      <h3 className="font-sans text-base font-bold uppercase tracking-[0.12em] text-indigo">How we help</h3>
                      <ul className="mt-4 space-y-3">
                        {a.helps.map((h) => (
                          <li key={h} className="flex gap-3">
                            <Check className="text-[var(--accent-ink)]" />
                            <span className="text-body">{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      {isCorporate ? (
                        <>
                          <h3 className="font-sans text-base font-bold uppercase tracking-[0.12em] text-indigo">For companies &amp; institutions</h3>
                          <p className="mt-4 text-body">
                            Every corporate programme is designed around your objectives — from a single workshop to a multi-session learning journey.
                          </p>
                        </>
                      ) : (
                        <>
                          <h3 className="font-sans text-base font-bold uppercase tracking-[0.12em] text-indigo">Recommended programmes</h3>
                          <ProgrammeLinks slugs={a.programmeSlugs} />
                          <h3 className="mt-6 font-sans text-base font-bold uppercase tracking-[0.12em] text-indigo">Included free</h3>
                          <ProgrammeLinks slugs={addOnProgrammes.map((p) => p.slug)} addOn />
                        </>
                      )}
                    </div>
                  </div>

                  <div className="mt-9 flex flex-wrap gap-4">
                    {isCorporate ? (
                      <>
                        <ButtonLink href="/corporate-training">Explore corporate training</ButtonLink>
                        <ButtonLink href={enquireHref} variant="outline">
                          Request a proposal
                        </ButtonLink>
                      </>
                    ) : (
                      <ButtonLink href={enquireHref}>Speak with a counsellor</ButtonLink>
                    )}
                  </div>
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
