import { faqs } from "@/data/content";
import EnquirySection from "@/components/sections/EnquirySection";
import PageHero from "@/components/sections/PageHero";
import Faq from "@/components/ui/Faq";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact KTS Chennai — Course Enquiry & Enrolment",
  description: "Enquire about a KTS course in Chennai. A learning counsellor will call you with the current classroom schedule, fees and admission details.",
  path: "/contact",
  keywords: ["KTS Chennai contact", "course enquiry Chennai"],
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        path="/contact"
        crumbs={[{ label: "Contact & Enrolment" }]}
        kicker="Contact & Enrolment"
        title="Your next step starts with a short conversation."
        lede="Send us an enquiry and a learning counsellor will help you choose the programme and batch that suit your goals. There is no obligation to enrol."
      />
      <EnquirySection title="Enquire about a programme." />
      <Section tone="white">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading kicker="Questions" title="Before you enrol." />
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </Container>
      </Section>
    </>
  );
}
