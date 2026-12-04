import Image from "next/image";
import { corporateEnquirySteps, corporateFormats, corporateProcess, corporateSegments } from "@/data/content";
import { photos } from "@/images";
import EnquirySection from "@/components/sections/EnquirySection";
import PageHero from "@/components/sections/PageHero";
import { IconTile } from "@/components/ui/Icon";
import { ButtonLink, CheckList, Container, Section, SectionHeading } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Corporate Training in Chennai — Communication, Leadership & SAP",
  description: "Customised corporate training in Chennai for companies and institutions: business communication, team effectiveness, leadership, graduate induction and SAP training.",
  path: "/corporate-training",
  keywords: ["corporate training in Chennai", "corporate training companies Chennai", "soft skills corporate training Chennai", "leadership training for managers Chennai", "SAP corporate training"],
});

export default function CorporateTrainingPage() {
  return (
    <>
      <PageHero
        path="/corporate-training"
        crumbs={[{ label: "Corporate Training" }]}
        kicker="Corporate Training"
        title="Develop people. Strengthen teams. Improve workplace effectiveness."
        lede="Custom programmes for companies and institutions in Chennai — designed around your objectives, your people and your schedule."
        image={photos.serveOrganisations}
        imageAlt="Corporate trainees in a conference room"
        actions={
          <>
            <ButtonLink href="#enquire" variant="accent">
              Request a training proposal
            </ButtonLink>
            <ButtonLink href="#process" variant="outline-light" arrow={false}>
              How we work with you
            </ButtonLink>
          </>
        }
      />

      {/* Segments */}
      <Section tone="light">
        <Container>
          <SectionHeading kicker="Who we work with" title="Programmes built for your organisation." />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {corporateSegments.map((s) => (
              <article key={s.title} className="flex flex-col rounded-2xl border border-line bg-white p-8">
                <IconTile name={s.icon} />
                <h3 className="mt-5 text-[1.7rem] text-indigo">{s.title}</h3>
                <p className="mt-3 text-body">{s.body}</p>
                <h4 className="mt-7 text-base text-muted">Popular programmes</h4>
                <CheckList items={s.offers} className="mt-3" />
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Process */}
      <Section tone="dark" id="process" className="ring-motif">
        <Container>
          <SectionHeading
            dark
            kicker="Our engagement approach"
            title="From objectives to outcomes, in five steps."
            lede="Every corporate programme starts with a conversation about what you need to achieve."
          />
          <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {corporateProcess.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-white/15 bg-white/5 p-6">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-violet text-xl font-semibold text-indigo">{i + 1}</span>
                <h3 className="mt-5 text-[1.5rem] text-white">{s.title}</h3>
                <p className="mt-2 text-white/75">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Formats */}
      <Section tone="white">
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeading
              kicker="Delivery formats"
              title="Delivered in the way that suits your team."
              lede="Tell us about your organisation, the people taking part and your learning objectives. We will work with you to develop a suitable training proposal."
            />
            <ul className="mt-8 flex flex-wrap gap-3">
              {corporateFormats.map((f) => (
                <li key={f} className="rounded-full border border-line bg-paper px-5 py-2.5 font-medium text-indigo">
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:col-span-6">
            <Image src={photos.leadershipBriefing} alt="A professional in a suit at his office desk" fill quality={70} sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover object-top" />
          </div>
        </Container>
      </Section>

      <EnquirySection
        title="Request a training proposal."
        intro="Share a few details about your organisation and what you would like to achieve. Our team will contact you to discuss your requirements."
        defaultProgramme="corporate-training"
        defaultProfile="corporate"
        steps={corporateEnquirySteps}
      />
    </>
  );
}
