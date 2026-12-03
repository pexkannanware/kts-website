import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ADD_ON_LABEL,
  addOnProgrammes,
  categoryLabels,
  getPathway,
  getProgramme,
  isAddOn,
  pathways,
  pathwayProgrammes,
  programmeHref,
  programmes,
  type Programme,
} from "@/data/programmes";
import { site } from "@/config/site";
import JsonLd from "@/components/seo/JsonLd";
import { courseJsonLd, pageMetadata, programmeSeo } from "@/lib/seo";
import { enrolTarget } from "@/lib/enrolment";
import CourseCard from "@/components/sections/CourseCard";
import EnquirySection from "@/components/sections/EnquirySection";
import PageHero from "@/components/sections/PageHero";
import Icon from "@/components/ui/Icon";
import { SelectionProcess, TransformationJourney } from "@/components/programme/ProcessFlow";
import { Arrow, ButtonLink, CheckList, Container, Kicker, Section, SectionHeading } from "@/components/ui/primitives";

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/courses/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) return {};
  const imageSrc = typeof programme.image === "string" ? programme.image : programme.image.src;
  const seo = programmeSeo[programme.slug];
  return pageMetadata({
    title: seo?.title ?? `${programme.title} in ${site.location.city}`,
    description: seo?.description ?? programme.summary,
    keywords: seo?.keywords,
    path: programmeHref(programme),
    image: imageSrc,
  });
}

/* The page shell renders instantly on navigation; the course content, which
   depends on the URL, streams in inside the Suspense boundary. All course
   pages are prebuilt, so in practice the content is immediate. */
export default function CoursePage({ params }: PageProps<"/courses/[slug]">) {
  return (
    <Suspense fallback={<div className="ring-motif min-h-[70vh] bg-indigo" aria-busy="true" />}>
      <CourseContent params={params} />
    </Suspense>
  );
}

async function CourseContent({ params }: { params: PageProps<"/courses/[slug]">["params"] }) {
  const { slug } = await params;
  const p = getProgramme(slug);
  if (!p) notFound();

  const pathway = p.pathway ? getPathway(p.pathway) : undefined;
  const addOn = isAddOn(p);
  // Add-ons cannot be joined on their own, so their enquiry is not pre-filled with the add-on.
  const enquire = enrolTarget({ programmeSlug: addOn ? undefined : p.slug, intent: "enrol" });
  // Career-stage pages show add-ons in their own section, so they are not repeated as "related".
  const related = p.related
    .map(getProgramme)
    .filter((r) => r !== undefined)
    .filter((r) => !(pathway && isAddOn(r)));
  const curriculumLabel = p.curriculum.kind === "phases" ? "Phase" : p.curriculum.kind === "focus" ? "Focus area" : "Module";

  const facts = [
    { label: "Location", value: `${site.location.city} · in person` },
    ...p.facts.filter((f) => f.label !== "Delivery"),
    ...(addOn ? [{ label: "Comes with", value: "Every career-stage programme" }] : [{ label: "Batch dates", value: "Shared after your enquiry" }]),
  ];

  return (
    <>
      <JsonLd data={courseJsonLd(p)} />
      <PageHero
        crumbs={[{ label: "Courses & Curriculum", href: "/courses" }, { label: p.navLabel }]}
        path={programmeHref(p)}
        kicker={pathway ? `Career-stage programme · ${pathway.label}` : addOn ? `${ADD_ON_LABEL} · ${categoryLabels[p.category]}` : `${categoryLabels[p.category]} · Signature programme`}
        title={p.title}
        lede={
          <>
            <span className="block font-serif text-2xl text-violet-300">{p.headline}</span>
            <span className="mt-4 block">{p.summary}</span>
          </>
        }
        image={p.image}
        imageAlt={p.imageAlt}
        actions={
          <>
            {addOn ? (
              <ButtonLink href="/courses#career-stage" variant="accent">
                See the programmes it comes with
              </ButtonLink>
            ) : (
              <ButtonLink href={enquire.href} variant="accent">
                Enquire about this course
              </ButtonLink>
            )}
            <ButtonLink href="#curriculum" variant="outline-light" arrow={false}>
              See the curriculum
            </ButtonLink>
          </>
        }
      />

      {/* Key facts */}
      <div className="border-b border-line bg-white">
        <Container>
          <dl className="grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-flow-col lg:auto-cols-fr">
            {facts.map((f) => (
              <div key={f.label} className="py-6 sm:pr-8">
                <dt className="text-base text-muted">{f.label}</dt>
                <dd className="mt-1 font-semibold text-indigo">{f.value}</dd>
              </div>
            ))}
            <div className="py-6 sm:pr-8">
              <dt className="text-base text-muted">Course fee</dt>
              <dd className="mt-1">
                {addOn ? (
                  <span className="inline-flex rounded-full bg-tangerine px-3 py-1 font-bold text-ink">Included free</span>
                ) : (
                <Link
                  href={enquire.href}
                  className="group inline-flex items-center gap-2 font-semibold text-violet-700 underline decoration-violet/50 decoration-2 underline-offset-4 hover:decoration-violet-700"
                >
                  Contact us <Arrow size={16} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                )}
              </dd>
            </div>
          </dl>
        </Container>
      </div>

      {/* Overview */}
      <Section tone="light">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Kicker>Course overview</Kicker>
            <div className="mt-6 space-y-5 text-xl leading-relaxed text-body">
              {p.intro.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </div>
          <aside className="rounded-2xl border border-line bg-white p-7 lg:col-span-5">
            <h2 className="text-2xl text-indigo">Who this course is for</h2>
            <CheckList items={p.audience} className="mt-5" />
          </aside>
        </Container>
      </Section>

      {/* Outcomes */}
      <Section tone="white">
        <Container>
          <SectionHeading kicker="Outcomes" title="What you will be able to do" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {p.outcomes.map((o) => (
              <div key={o} className="flex gap-4 rounded-2xl bg-violet-50 p-6">
                <Icon name="assessment" size={24} className="mt-0.5 text-violet-700" />
                <p className="font-medium text-indigo">{o}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Curriculum */}
      <Section tone="light" id="curriculum">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading kicker="Curriculum" title={p.curriculum.title} lede="Each topic combines instruction, guided practice and feedback." />
          </div>
          <ol className="space-y-3 lg:col-span-8">
            {p.curriculum.items.map((m, i) => (
              <li key={m.title} className="flex gap-5 rounded-2xl border border-line bg-white p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-indigo font-semibold text-white">{i + 1}</span>
                <div>
                  <p className="text-[0.95rem] text-muted">
                    {curriculumLabel} {i + 1}
                  </p>
                  <h3 className="mt-0.5 text-[1.35rem] text-indigo">{m.title}</h3>
                  <p className="mt-1.5 text-body">{m.topics}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Selection & transformation — career-stage (Transformation Specialist) programmes */}
      {p.pathway ? (
        <section id="process" className="relative overflow-hidden bg-paper py-20 lg:py-28">
          <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-violet-100 blur-[100px]" aria-hidden />
          <div className="pointer-events-none absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-tangerine-100 blur-[100px]" aria-hidden />
          <Container className="relative space-y-8">
            <div className="rounded-[32px] bg-white p-6 shadow-[0_30px_70px_-50px_rgba(41,38,95,0.5)] ring-1 ring-line sm:p-10 lg:p-14">
              <SectionHeading kicker="How you join" title="Selection process" lede="A structured, multi-stage process to assess readiness and fit." />
              <div className="mt-12">
                <SelectionProcess />
              </div>
            </div>
            <div className="rounded-[32px] bg-white p-6 shadow-[0_30px_70px_-50px_rgba(41,38,95,0.5)] ring-1 ring-line sm:p-10 lg:p-14">
              <SectionHeading
                kicker="How you grow"
                title="Transformation journey"
                lede="Your step-by-step pathway from domain knowledge to Transformation Specialist."
              />
              <div className="mt-12">
                <TransformationJourney />
              </div>
            </div>
          </Container>
        </section>
      ) : null}

      {pathway ? <IncludedAddOns /> : null}
      {addOn ? <ComesWith addOn={p} /> : null}

      {/* Assessment + notes */}
      {p.assessment?.length || p.notes?.length ? (
        <Section tone="white">
          <Container className="grid gap-10 lg:grid-cols-12">
            {p.assessment?.length ? (
              <div className="lg:col-span-7">
                <SectionHeading kicker="Assessment" title="How your progress is measured" />
                <ul className="mt-8 flex flex-wrap gap-3">
                  {p.assessment.map((a) => (
                    <li key={a} className="rounded-full border border-line bg-paper px-5 py-2.5 font-medium text-indigo">
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {p.notes?.length ? (
              <div className="self-start rounded-2xl border-l-4 border-violet bg-violet-50 p-7 lg:col-span-5">
                <h2 className="font-sans text-lg font-semibold tracking-normal text-indigo">Please note</h2>
                {p.notes.map((n) => (
                  <p key={n} className="mt-3 text-body">
                    {n}
                  </p>
                ))}
              </div>
            ) : null}
          </Container>
        </Section>
      ) : null}

      {/* Related */}
      {related.length ? (
        <Section tone="light">
          <Container>
            <SectionHeading kicker="You may also consider" title="Related courses" />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <CourseCard key={r.slug} programme={r} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {addOn ? (
        <EnquirySection title="Enquire about a career-stage programme" />
      ) : (
        <EnquirySection title={`Enquire about ${p.navLabel}`} defaultProgramme={p.slug} />
      )}
    </>
  );
}

/* ---------------- Add-on sections ---------------- */

function PlusMark({ className = "h-9 w-9 text-xl" }: { className?: string }) {
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-full bg-tangerine font-bold leading-none text-ink ${className}`} aria-hidden>
      +
    </span>
  );
}

/** On a career-stage programme: the finishing school add-ons it includes free. */
function IncludedAddOns() {
  return (
    <section id="add-ons" className="border-y border-tangerine-100 bg-tangerine-50 py-20 lg:py-24">
      <Container>
        <div className="flex gap-5">
          <PlusMark className="mt-1 h-12 w-12 text-2xl" />
          <SectionHeading
            kicker="Included free · Finishing school add-ons"
            title="Four professional-skills courses come with this programme."
            lede="At no extra cost, this programme includes all four finishing school add-ons, so your technical training is finished with the professional skills employers look for."
          />
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {addOnProgrammes.map((a) => (
            <CourseCard key={a.slug} programme={a} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/** On an add-on: the career-stage programmes it comes free with. */
function ComesWith({ addOn }: { addOn: Programme }) {
  return (
    <section id="comes-with" className="border-y border-tangerine-100 bg-tangerine-50 py-20 lg:py-24">
      <Container>
        <div className="flex gap-5">
          <PlusMark className="mt-1 h-12 w-12 text-2xl" />
          <SectionHeading
            kicker={ADD_ON_LABEL}
            title="Included free with every career-stage programme."
            lede={`${addOn.navLabel} is not sold separately. It comes as a free bonus when you enrol in any of these programmes.`}
          />
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pathways.map((pw) => (
            <div key={pw.slug} className="flex flex-col rounded-2xl bg-white p-6 ring-1 ring-line">
              <Link href={`/courses#${pw.slug}`} className="font-serif text-[1.25rem] font-semibold leading-tight text-indigo hover:text-violet-700">
                {pw.label}
              </Link>
              <ul className="mt-4 space-y-1">
                {pathwayProgrammes(pw).map((prog) => (
                  <li key={prog.slug}>
                    <Link href={programmeHref(prog)} className="group flex items-center justify-between gap-2 rounded-lg py-1.5 text-body hover:text-indigo">
                      {prog.navLabel}
                      <Arrow size={16} className="shrink-0 text-violet-700 opacity-60 transition group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
