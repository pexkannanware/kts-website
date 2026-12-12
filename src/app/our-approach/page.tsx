import Image from "next/image";
import { classroomMoments, ktsPillars, learningCycle, teachingMethods } from "@/data/content";
import { photos } from "@/images";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import ApproachTemple from "@/components/sections/ApproachTemple";
import { IconTile } from "@/components/ui/Icon";
import { Check, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our Approach — Practical Classroom Training in Chennai",
  description: "How KTS teaches in Chennai: practical training, simulations, projects, feedback and assessment — delivered in person, in the classroom.",
  path: "/our-approach",
  keywords: ["classroom training Chennai", "practical training institute Chennai"],
});

export default function ApproachPage() {
  return (
    <>
      <PageHero
        path="/our-approach"
        crumbs={[{ label: "Our Approach" }]}
        kicker="Our Approach"
        title="You learn a skill by practising it — with someone watching and helping."
        lede="Our teaching rests on five simple ideas: practical training, simulations, projects, feedback and assessment. Together, they turn knowledge into ability you can use at work."
        image={photos.classroomSeminar}
        imageAlt="A trainer in a suit presenting from a tablet"
      />

      {/* Five pillars */}
      <Section tone="light">
        <Container>
          <SectionHeading kicker="Five pillars" title="How every KTS course is built." />
          <ApproachTemple pillars={ktsPillars} />
          <h3 className="mt-16 text-[clamp(1.6rem,3vw,2.1rem)] text-indigo">How we teach them.</h3>
          <ol className="mt-8 space-y-5">
            {teachingMethods.map((p, i) => (
              <li key={p.title} className="grid gap-6 rounded-2xl border border-line bg-white p-7 md:grid-cols-12 md:items-center lg:p-9">
                <div className="flex items-center gap-5 md:col-span-4">
                  <IconTile name={p.icon} />
                  <div>
                    <p className="text-base text-muted">Method {i + 1}</p>
                    <h4 className="font-serif text-[1.6rem] font-bold leading-tight tracking-tight text-indigo">{p.title}</h4>
                  </div>
                </div>
                <p className="text-lg text-body md:col-span-4">{p.body}</p>
                <ul className="space-y-2.5 md:col-span-4 md:border-l md:border-line md:pl-8">
                  {p.examples.map((e) => (
                    <li key={e} className="flex gap-3">
                      <Check className="text-violet-700" />
                      <span className="text-body">{e}</span>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Learning cycle */}
      <Section tone="dark" className="ring-motif">
        <Container>
          <SectionHeading
            dark
            kicker="The learning cycle"
            title="Five steps, repeated until the skill becomes natural."
            lede="Each module moves through the same cycle. You do not just hear about a skill — you try it, get feedback, and try again."
          />
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {learningCycle.map((s, i) => (
              <li key={s.step} className="relative rounded-2xl border border-white/15 bg-white/5 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-violet text-xl font-semibold text-indigo">{i + 1}</span>
                <h3 className="mt-5 text-[1.5rem] text-white">{s.step}</h3>
                <p className="mt-2 text-white/75">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-white/70">After step 5, the cycle begins again at a higher level.</p>
        </Container>
      </Section>

      {/* In the classroom */}
      <Section tone="white">
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-5">
            <Image src={photos.classroomLab} alt="Learners collaborating around a conference table with laptops" fill quality={70} sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="lg:col-span-7 lg:pl-6">
            <SectionHeading
              kicker="In the classroom"
              title="Why we teach in person."
              lede="Practice, feedback and discussion work best face to face. Here is what a typical KTS session includes."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {classroomMoments.map((m) => (
                <div key={m.title} className="rounded-2xl bg-violet-50 p-6">
                  <h3 className="font-sans text-lg font-semibold tracking-normal text-indigo">{m.title}</h3>
                  <p className="mt-2 text-body">{m.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Honesty */}
      <Section tone="light">
        <Container>
          <div className="mx-auto max-w-3xl rounded-3xl border-l-4 border-violet bg-white p-8 lg:p-12">
            <h2 className="text-[clamp(1.7rem,3vw,2.3rem)] text-indigo">Clear about what we promise.</h2>
            <p className="mt-5 text-lg text-body">
              Our programmes are designed to strengthen relevant knowledge and skills. We do not promise jobs: employment outcomes depend on
              individual performance, experience, employer requirements and market conditions. SAP programme completion is not an official SAP
              certification. If you have questions about any programme, we will answer them honestly before you enrol.
            </p>
          </div>
        </Container>
      </Section>

      <CtaBand title="See the approach for yourself." body="Talk to a learning counsellor about how a KTS course would work for you." />
    </>
  );
}
