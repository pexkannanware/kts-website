import Link from "next/link";
import { faqs } from "@/data/content";
import { addOnProgrammes, pathways, pathwayProgrammes, programmeHref, programmes, signatureProgramme } from "@/data/programmes";
import AddOnFormula from "@/components/sections/AddOnFormula";
import CourseCard from "@/components/sections/CourseCard";
import CtaBand from "@/components/sections/CtaBand";
import PageHero from "@/components/sections/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import Faq from "@/components/ui/Faq";
import { Container, Kicker, Section, SectionHeading } from "@/components/ui/primitives";
import { faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "SAP & Technology Courses in Chennai with Free Soft Skills Training",
  description:
    "KTS courses in Chennai: SAP functional, SAP ABAP on Cloud, Citizen Developer and Second Innings programmes — each with free spoken English, soft skills, leadership and interview training.",
  path: "/courses",
  keywords: ["courses in Chennai", "SAP course in Chennai", "finishing school in Chennai", "spoken English classes Chennai", "soft skills training Chennai"],
});

export default function CoursesPage() {
  const careerStageCount = pathways.reduce((n, pw) => n + pathwayProgrammes(pw).length, 0);
  const jump = [
    { href: "#how-it-works", label: "How it works" },
    ...pathways.map((pw) => ({ href: `#${pw.slug}`, label: pw.label })),
    { href: "#add-ons", label: `Free add-ons (${addOnProgrammes.length})` },
    { href: "#signature", label: "Signature programme" },
  ];

  return (
    <>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        crumbs={[{ label: "Courses & Curriculum" }]}
        path="/courses"
        kicker="Courses & Curriculum · Chennai"
        title="Your career-stage programme, with finishing school add-ons free."
        lede={`Choose an SAP or technology programme for where you are today. Communication, soft skills, leadership and career readiness come with it at no extra cost. ${programmes.length} in-person classroom courses in Chennai, each with a clear curriculum.`}
      />

      {/* Jump menu */}
      <nav aria-label="Course groups" className="sticky top-[76px] z-30 border-b border-line bg-white/95 backdrop-blur lg:top-[84px]">
        <Container>
          <ul className="-mx-1 flex gap-2 overflow-x-auto py-3">
            {jump.map((j) => (
              <li key={j.href} className="shrink-0">
                <a href={j.href} className="inline-flex min-h-11 items-center rounded-full border border-line px-4 font-medium text-indigo hover:border-violet hover:bg-violet-50">
                  {j.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      {/* ---------- How it works ---------- */}
      <Section tone="white" id="how-it-works">
        <Container>
          <SectionHeading
            kicker="How our courses fit together"
            title="One programme. The finishing skills come free."
            lede="Career-stage programmes build your technical capability. The finishing school add-ons, included free, build the professional skills to use it at work."
          />
          <AddOnFormula className="mt-12" />
        </Container>
      </Section>

      {/* ---------- By career stage ---------- */}
      <Section tone="light" id="career-stage">
        <Container>
          <SectionHeading
            kicker={`Career-stage programmes · ${careerStageCount} courses`}
            title="Programmes for where you are today."
            lede="In-depth SAP and technology programmes built around your starting point. Every one includes all four finishing school add-ons free."
          />
          <div className="mt-14 space-y-16">
            {pathways.map((pw) => {
              return (
                <div key={pw.slug} id={pw.slug}>
                  <div className="flex flex-col gap-2 border-b border-line pb-5 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                      <Kicker>{pw.label}</Kicker>
                      <h3 className="mt-3 text-[1.7rem] text-indigo">{pw.headline}</h3>
                    </div>
                    <p className="text-base text-muted">
                      {pathwayProgrammes(pw).length} {pathwayProgrammes(pw).length === 1 ? "course" : "courses"}
                    </p>
                  </div>
                  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {pathwayProgrammes(pw).map((p) => (
                      <CourseCard key={p.slug} programme={p} withImage />
                    ))}
                  </div>
                  <div className="mt-6 flex flex-col gap-3 rounded-2xl bg-tangerine-50 p-5 ring-1 ring-tangerine-100 sm:flex-row sm:items-center">
                    <p className="flex shrink-0 items-center gap-3 font-semibold text-indigo">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-tangerine text-lg font-bold leading-none text-ink" aria-hidden>
                        +
                      </span>
                      Included free
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {addOnProgrammes.map((a) => (
                        <li key={a.slug}>
                          <Link
                            href={programmeHref(a)}
                            className="inline-flex min-h-10 items-center rounded-full bg-white px-4 text-[0.98rem] font-semibold text-indigo ring-1 ring-tangerine-100 hover:ring-tangerine"
                          >
                            {a.navLabel}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* ---------- Finishing school add-ons ---------- */}
      <Section tone="white" id="add-ons">
        <Container>
          <SectionHeading
            kicker={`Free finishing school add-ons · ${addOnProgrammes.length} courses`}
            title="Included free with every career-stage programme."
            lede="Communication, soft skills, leadership and career readiness, practised in person with trainer feedback. They come as a bonus with your programme and are not sold separately."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {addOnProgrammes.map((p) => (
              <CourseCard key={p.slug} programme={p} withImage />
            ))}
          </div>
        </Container>
      </Section>

      {/* ---------- Signature programme ---------- */}
      <Section tone="light" id="signature">
        <Container className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker="Signature programme"
              title={signatureProgramme.headline}
              lede={`${signatureProgramme.summary} Ideal for graduates in Chennai preparing for their first professional role.`}
            />
          </div>
          <div className="lg:col-span-6">
            <CourseCard programme={signatureProgramme} withImage />
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading kicker="Questions" title="Common questions about our courses." />
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
