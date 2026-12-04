import { mentoring, mission, recognitions, values, vision } from "@/data/content";
import { photos } from "@/images";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import People from "@/components/sections/People";
import { Container, Kicker, Section, SectionHeading, cx } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About KTS — DPIIT-Recognised Finishing School in Chennai",
  description: "About KTS, a professional finishing school in Chennai: our vision and mission, leadership and Gurus, teaching philosophy and Government of India recognition.",
  path: "/about",
  keywords: ["finishing school Chennai", "training institute in Chennai", "DPIIT recognised startup Chennai"],
});

const MENTOR_ACCENTS = ["accent-tangerine", "accent-violet", "accent-sun", "accent-indigo"];

export default function AboutPage() {
  const jump = [
    { href: "#who-we-are", label: "Who we are" },
    { href: "#faculty", label: "Leadership & Gurus" },
    { href: "#philosophy", label: "Teaching philosophy" },
    { href: "#recognition", label: "Recognition" },
  ];

  return (
    <>
      <PageHero
        path="/about"
        crumbs={[{ label: "About Us" }]}
        kicker="About Us"
        title="Preparing people for the world of work."
        lede="KTS is a professional finishing school in Chennai, bridging the gap between academic learning, technical competence and professional effectiveness."
        image={photos.library}
        imageAlt="Rows of bookshelves in a library"
      >
        <ul className="mt-10 flex flex-wrap gap-2">
          {jump.map((j) => (
            <li key={j.href}>
              <a href={j.href} className="inline-flex min-h-11 items-center rounded-full bg-white/10 px-4 font-medium text-white ring-1 ring-white/20 hover:bg-white hover:text-indigo">
                {j.label}
              </a>
            </li>
          ))}
        </ul>
      </PageHero>

      {/* Who we are + vision & mission, colour-blocked */}
      <Section tone="light" id="who-we-are">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading kicker="Who we are" title="Knowledge, applied." />
            </div>
            <div className="space-y-5 text-xl leading-relaxed text-body lg:col-span-6">
              <p>
                At KTS, we believe education should prepare people not only to earn qualifications, but to apply their knowledge, communicate
                effectively and contribute meaningfully in the workplace.
              </p>
              <p>
                Our programmes bring together technical training, communication, behavioural development and leadership learning in a practical
                and structured environment.
              </p>
            </div>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="ring-motif relative overflow-hidden rounded-[32px] bg-indigo p-8 text-white lg:p-12">
              <Kicker dark>Our vision</Kicker>
              <p className="mt-5 font-serif text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-snug">{vision}</p>
            </div>
            <div className="relative overflow-hidden rounded-[32px] bg-sun p-8 text-ink lg:p-12">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-tangerine/30 blur-2xl" aria-hidden />
              <p className="relative flex items-center gap-3 text-base font-bold text-ink">
                <span className="h-[3px] w-11 rounded-full bg-ink" aria-hidden />
                Our mission
              </p>
              <p className="relative mt-5 font-serif text-[clamp(1.5rem,2.4vw,2rem)] font-medium leading-snug">{mission}</p>
            </div>
          </div>
        </Container>
      </Section>

      <People id="faculty" />

      {/* Teaching philosophy */}
      <Section tone="dark" id="philosophy" className="ring-motif">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              dark
              kicker="Teaching philosophy"
              title={
                <>
                  From knowing <span className="text-gradient">to doing.</span>
                </>
              }
              lede="Our Gurus explain, demonstrate, observe and help each learner improve — cycle after cycle."
            />
          </div>
          <div className="lg:col-span-7">
            <h3 className="font-sans text-lg font-bold uppercase tracking-[0.14em] text-sun">The values we teach by</h3>
            <dl className="mt-5 divide-y divide-white/15 border-y border-white/15">
              {values.map((v) => (
                <div key={v.title} className="grid gap-2 py-5 sm:grid-cols-3 sm:gap-6">
                  <dt className="font-serif text-xl font-semibold text-white">{v.title}</dt>
                  <dd className="text-white/80 sm:col-span-2">{v.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
        <Container className="mt-16">
          <h3 className="font-sans text-lg font-bold uppercase tracking-[0.14em] text-violet-300">How our Gurus mentor</h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {mentoring.map((m, i) => (
              <div key={m.title} className={cx(MENTOR_ACCENTS[i], "rounded-2xl bg-white/[0.06] p-7 ring-1 ring-white/12")}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] font-serif text-lg font-bold text-[var(--accent-on)] ring-2 ring-white/20">
                  {i + 1}
                </span>
                <h4 className="mt-5 font-serif text-[1.35rem] text-white">{m.title}</h4>
                <p className="mt-2 text-white/75">{m.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Recognition */}
      <Section tone="white" id="recognition">
        <Container>
          <SectionHeading
            kicker="Government recognition"
            title="Recognised by the Government of India."
            lede="The organisation behind KTS is a DPIIT-recognised startup and a registered MSME."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {recognitions.map((r, i) => (
              <article key={r.title} className={cx(i === 0 ? "accent-violet" : "accent-tangerine", "relative overflow-hidden rounded-2xl bg-paper p-7 ring-1 ring-line")}>
                <span className="absolute inset-y-0 left-0 w-1.5 bg-[var(--accent)]" aria-hidden />
                <p className="text-base font-semibold text-[var(--accent-ink)]">{r.authority}</p>
                <h3 className="mt-2 text-[1.6rem] text-indigo">{r.title}</h3>
                <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                  {r.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-[0.95rem] text-muted">{f.label}</dt>
                      <dd className="mt-0.5 font-semibold text-indigo">{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand title="Want to know more about KTS?" body="Speak with our team about our programmes, our Gurus and how we can help you." />
    </>
  );
}
