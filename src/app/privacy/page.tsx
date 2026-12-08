import Link from "next/link";
import { contact, site } from "@/config/site";
import PageHero from "@/components/sections/PageHero";
import { Container, Section } from "@/components/ui/primitives";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Notice",
  description: "How KTS uses the personal information you share through our enquiry form.",
  path: "/privacy",
});

/* Enquiry privacy notice. Have this reviewed before launch and extend it if
   analytics, cookies, CRM integrations or payments are added. */
export default function PrivacyPage() {
  return (
    <>
      <PageHero path="/privacy" crumbs={[{ label: "Privacy Notice" }]} kicker="Privacy Notice" title="How we use your enquiry information." />
      <Section tone="white">
        <Container>
          <div className="prose-kts max-w-3xl text-lg">
            <h2 className="!mt-0">Who we are</h2>
            <p>
              {site.name} (&ldquo;{site.shortName}&rdquo;, &ldquo;we&rdquo;) operates this website. This notice explains how we handle personal
              information submitted through the enquiry forms on this website.
            </p>
            <h2>What we collect</h2>
            <p>
              When you send an enquiry we collect the details you provide: your name, email address, mobile number, learner profile,
              organisation (if given), programme of interest, preferred format, preferred contact time and any message you include.
            </p>
            <h2>How we use it</h2>
            <p>
              We use this information only to respond to your enquiry — to contact you by phone, email or WhatsApp about the programme you
              asked about, and to share schedule, fee and admission details. We do not sell your information.
            </p>
            <h2>Your consent and choices</h2>
            <p>
              We contact you only after you have given consent on the enquiry form. You may ask us at any time to stop contacting you, or to
              access, correct or delete the information you shared with us.
            </p>
            <h2>Retention and security</h2>
            <p>
              Enquiries are saved to a private Google Sheet that only our admissions team can open, and kept only for as long as needed to
              respond and to follow up on your request. We take reasonable measures to protect the information you share.
            </p>
            <h2>Contact</h2>
            <p>
              {contact.email ? (
                <>
                  For any privacy request, email <a href={`mailto:${contact.email}`}>{contact.email}</a>.
                </>
              ) : (
                <>
                  For any privacy request, send us a message through the <Link href="/contact">enquiry form</Link>.
                </>
              )}
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
