import type { Metadata } from "next";
import { contact, site, socials } from "@/config/site";
import { programmeHref, type Programme } from "@/data/programmes";

/* ------------------------------------------------------------------
   SEO helpers.

   Titles and descriptions target what learners in Chennai search for
   ("SAP course in Chennai", "spoken English classes in Chennai",
   "soft skills training in Chennai", "finishing school in Chennai",
   "corporate training in Chennai" …). Keep each title under ~60
   characters before the " | KTS Chennai" suffix the layout adds, and
   each description under ~160 characters.
------------------------------------------------------------------- */

export const OG_IMAGE = { url: "/brand/og-image.png", width: 1200, height: 630, alt: "KTS Finishing School logo" };

/** Metadata for a page: title, description, canonical URL and social cards. */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  image,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  absoluteTitle?: boolean;
}): Metadata {
  const images = image ? [{ url: image, alt: title }] : [OG_IMAGE];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_IN",
      url: path,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

/* ---------------- Per-course search copy ---------------- */

export const programmeSeo: Record<string, { title: string; description: string; keywords: string[] }> = {
  "sap-functional-ts-ep": {
    title: "SAP Functional Training in Chennai for Experienced Professionals",
    description:
      "Classroom SAP functional programme in Chennai for finance, treasury, supply chain and production professionals moving into SAP roles. Includes free soft skills and leadership training.",
    keywords: ["SAP training in Chennai", "SAP functional course Chennai", "SAP finance training Chennai", "SAP course for experienced professionals"],
  },
  "sap-functional-ts-fr": {
    title: "SAP Course in Chennai for Freshers — SAP Functional Training",
    description:
      "In-person SAP functional course in Chennai for freshers and 0–2 years' experience: ERP concepts, SAP navigation and a capstone, plus free soft skills and interview training.",
    keywords: ["SAP course in Chennai for freshers", "SAP training Chennai", "SAP functional training Chennai", "ERP course Chennai"],
  },
  "sap-abap-on-cloud": {
    title: "SAP ABAP on Cloud Training in Chennai",
    description:
      "Learn SAP ABAP on Cloud in a Chennai classroom: build, deploy and manage cloud applications for the SAP ecosystem. For graduates and early-career developers.",
    keywords: ["SAP ABAP training in Chennai", "ABAP on Cloud course", "SAP ABAP course Chennai", "SAP BTP ABAP training"],
  },
  "citizen-developer": {
    title: "Low-Code / No-Code Citizen Developer Course in Chennai",
    description:
      "Citizen Developer course in Chennai: design and build business applications with low-code and no-code tools. No programming background needed.",
    keywords: ["low code course Chennai", "no code training Chennai", "citizen developer course", "low-code development training"],
  },
  "sap-functional-ts-si": {
    title: "SAP Finance Course in Chennai for Women Returning to Work",
    description:
      "Second Innings SAP functional programme in Chennai with an ERP Finance focus, for women restarting their careers after a break. Training, coaching and support.",
    keywords: ["career restart programme for women Chennai", "SAP course for women after career break", "ERP finance course Chennai", "women returning to work Chennai"],
  },
  "second-innings-business-management": {
    title: "Business Management Course in Chennai for Women After a Career Break",
    description:
      "Second Innings business management programme in Chennai for women returning to work: business development, resourcing, partnerships and brand strategy.",
    keywords: ["business management course Chennai", "career break course for women Chennai", "women restart career Chennai"],
  },
  "communication-spoken-english": {
    title: "Spoken English & Communication Training in Chennai — Free with SAP Courses",
    description:
      "Spoken English, business writing and presentation training in Chennai — included free with every KTS SAP and technology programme. In-person practice with feedback.",
    keywords: ["spoken English classes in Chennai", "communication skills training Chennai", "business English course Chennai", "presentation skills training Chennai"],
  },
  "soft-skills-professional-effectiveness": {
    title: "Soft Skills Training in Chennai — Free with Every KTS Programme",
    description:
      "Soft skills training in Chennai — teamwork, etiquette, time management and professional presence — included free with every KTS SAP and technology programme.",
    keywords: ["soft skills training in Chennai", "soft skills course Chennai", "personality development Chennai", "workplace etiquette training"],
  },
  "leadership-management": {
    title: "Leadership & Management Training in Chennai — Free with KTS Programmes",
    description:
      "Leadership and management training in Chennai — delegation, decision-making and conflict management — included free with every KTS career-stage programme.",
    keywords: ["leadership training in Chennai", "management training Chennai", "first time manager training Chennai", "leadership development programme"],
  },
  "career-readiness-employability": {
    title: "Interview Preparation Training in Chennai — Free with KTS Programmes",
    description:
      "Interview preparation in Chennai — mock interviews, group discussions and career planning — included free with every KTS SAP and technology programme.",
    keywords: ["interview training in Chennai", "employability skills training Chennai", "group discussion training Chennai", "job readiness course for freshers"],
  },
  "professional-launchpad": {
    title: "Finishing School for Graduates in Chennai — Professional Launchpad",
    description:
      "The Professional Launchpad: KTS's signature finishing school programme in Chennai. A technical specialisation such as SAP with communication, soft skills and career readiness.",
    keywords: ["finishing school in Chennai", "finishing school for graduates", "job ready programme for freshers Chennai", "graduate training programme Chennai"],
  },
};

/* ---------------- Structured data (JSON-LD) ---------------- */

const abs = (path: string) => `${site.url}${path === "/" ? "" : path}`;

function postalAddress() {
  return {
    "@type": "PostalAddress",
    ...(contact.address ? { streetAddress: contact.address } : {}),
    addressLocality: site.location.city,
    addressRegion: site.location.region,
    addressCountry: site.location.country,
  };
}

export const ORG_ID = `${site.url}/#organization`;

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": ORG_ID,
    name: site.name,
    alternateName: ["KTS", "KTS Finishing School", "KTS Finishing School Chennai"],
    description: site.description,
    slogan: site.promise,
    url: site.url,
    logo: abs("/brand/kts-logo.png"),
    image: abs("/brand/og-image.png"),
    address: postalAddress(),
    areaServed: { "@type": "City", name: site.location.city },
    ...(contact.phone ? { telephone: contact.phone } : {}),
    ...(contact.email ? { email: contact.email } : {}),
    ...(contact.mapUrl ? { hasMap: contact.mapUrl } : {}),
    ...(socials.length ? { sameAs: socials.map((s) => s.href) } : {}),
    knowsAbout: [
      "SAP functional training",
      "SAP ABAP on Cloud",
      "Low-code development",
      "Spoken English",
      "Soft skills",
      "Leadership and management",
      "Interview preparation",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

export function courseJsonLd(p: Programme) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: p.title,
    description: programmeSeo[p.slug]?.description ?? p.summary,
    url: abs(programmeHref(p)),
    inLanguage: "en",
    teaches: p.outcomes,
    provider: { "@type": "EducationalOrganization", "@id": ORG_ID, name: site.name, url: site.url },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Onsite",
      location: { "@type": "Place", name: `${site.name}, ${site.location.city}`, address: postalAddress() },
    },
  };
}

export function breadcrumbJsonLd(items: { label: string; href?: string }[], currentPath?: string) {
  const all = [{ label: "Home", href: "/" }, ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: abs(c.href) } : currentPath ? { item: abs(currentPath) } : {}),
    })),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
