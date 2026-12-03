import type { StaticImageData } from "next/image";
import { photos } from "@/images";

/* ------------------------------------------------------------------
   Programme catalogue

   Two families share one data model and one page template:

   1. Career-stage programmes — the core KTS programmes, grouped by
      pathway. URLs and labels are preserved from the previous site.
   2. Finishing school add-ons — communication, soft skills, leadership
      and career readiness. All four are INCLUDED FREE with every
      career-stage programme; they are not sold or taken separately.
   3. The Professional Launchpad — the signature finishing school
      programme for graduates.

   Durations, fees, batch sizes, trainer profiles and certificate
   details are intentionally absent until confirmed. Add them to
   `facts` when finalised and they render automatically.
------------------------------------------------------------------- */

export type PathwaySlug = "experienced-professionals" | "fresher-and-experienced" | "second-innings-program";

export type ProgrammeCategory = "sap" | "communication" | "soft-skills" | "leadership" | "career" | "signature" | "pathway";

export interface CurriculumModule {
  title: string;
  topics: string;
}

export interface ProgrammeFact {
  label: string;
  value: string;
}

export type ProgrammeImage = StaticImageData | string;

export interface Programme {
  slug: string;
  /** Label exactly as shown in navigation. */
  navLabel: string;
  title: string;
  /** Short headline under the title. */
  headline: string;
  summary: string;
  intro: string[];
  category: ProgrammeCategory;
  pathway?: PathwaySlug;
  image: ProgrammeImage;
  imageAlt: string;
  audience: string[];
  outcomes: string[];
  /** Either a sequenced curriculum or thematic focus areas. */
  curriculum: { kind: "modules" | "focus" | "phases"; title: string; items: CurriculumModule[] };
  assessment?: string[];
  /** Confirmed programme facts only. */
  facts: ProgrammeFact[];
  notes?: string[];
  related: string[];
}

/* Shared SAP functional curriculum framework (from the KTS curriculum pack). */
const sapModules: CurriculumModule[] = [
  { title: "Enterprise foundations", topics: "ERP concepts, organisational structures, master data and business process integration." },
  { title: "SAP navigation", topics: "System navigation, transactions or apps, roles and basic reporting." },
  { title: "Functional fundamentals", topics: "Concepts and configuration appropriate to the selected module." },
  { title: "End-to-end processes", topics: "Business scenarios relevant to finance, procurement, sales or production." },
  { title: "Practical exercises", topics: "Guided system tasks, case studies and troubleshooting." },
  { title: "Integration", topics: "How the selected module interacts with other business functions." },
  { title: "Capstone", topics: "A simulated business process with documentation and presentation." },
  { title: "Assessment", topics: "Practical tasks, conceptual assessment and project review." },
];

const sapIntegrityNote =
  "Programme completion is not an SAP certification. The SAP product, release and practice environment for each batch are confirmed by our admissions team before you enrol.";

const classroomFact: ProgrammeFact = { label: "Delivery", value: "In-person classroom" };

export const programmes: Programme[] = [
  /* ---------------- Finishing school programmes ---------------- */
  {
    slug: "communication-spoken-english",
    navLabel: "Communication & Spoken English",
    title: "Communication & Spoken English",
    headline: "Speak with clarity. Write with purpose. Present with presence.",
    summary:
      "Improve professional speaking, listening, business writing, presentations and confidence in workplace conversations.",
    intro: [
      "Workplace communication is a skill that improves with deliberate practice — in a room, with real listeners and honest feedback.",
      "This programme builds the spoken English, writing and presentation abilities professionals rely on every day, from a first introduction to a recommendation in front of senior stakeholders.",
    ],
    category: "communication",
    image: photos.communicationSpeaker,
    imageAlt: "A smiling, confident young woman",
    audience: [
      "Graduates preparing for interviews and first roles",
      "Professionals who want to communicate with more confidence",
      "Anyone who presents, writes or leads meetings at work",
    ],
    outcomes: [
      "Speak clearly and confidently in workplace conversations",
      "Write professional emails, notes and reports",
      "Structure and deliver persuasive presentations",
      "Contribute effectively to group discussions and meetings",
      "Explain ideas, handle objections and make recommendations",
    ],
    curriculum: {
      kind: "modules",
      title: "Curriculum",
      items: [
        { title: "Communication foundations", topics: "Clarity, purpose, audience and active listening." },
        { title: "Spoken English", topics: "Vocabulary, grammar in use, fluency and pronunciation." },
        { title: "Workplace conversations", topics: "Introductions, small talk, clarifying and asking questions." },
        { title: "Business writing", topics: "Emails, meeting notes, professional messages and reports." },
        { title: "Presentation skills", topics: "Structure, storytelling, visual aids and delivery." },
        { title: "Group discussions", topics: "Articulating ideas, respectful disagreement and participation." },
        { title: "Meetings", topics: "Agenda, contributions, summaries and action points." },
        { title: "Persuasion and influence", topics: "Explaining ideas, handling objections and making recommendations." },
      ],
    },
    assessment: [
      "Recorded presentations",
      "Email-writing tasks",
      "Mock meetings",
      "Individual speaking exercises",
      "Before-and-after communication evaluations",
    ],
    facts: [classroomFact],
    related: ["soft-skills-professional-effectiveness", "career-readiness-employability", "leadership-management"],
  },
  {
    slug: "soft-skills-professional-effectiveness",
    navLabel: "Soft Skills & Professional Effectiveness",
    title: "Soft Skills & Professional Effectiveness",
    headline: "The behaviours that make capability count.",
    summary:
      "Develop teamwork, interpersonal effectiveness, emotional intelligence, time management, adaptability and professional etiquette.",
    intro: [
      "Technical knowledge opens the door. How you work with people, manage yourself and carry yourself determines how far you go.",
      "This programme develops the interpersonal and self-management skills employers consistently look for — practised through role-play, team exercises and real scenarios rather than lectures alone.",
    ],
    category: "soft-skills",
    image: photos.softskillsCollaboration,
    imageAlt: "A smiling professional woman in a blazer",
    audience: [
      "Fresh graduates preparing for the workplace",
      "Early-career professionals building credibility",
      "Teams that want to collaborate more effectively",
    ],
    outcomes: [
      "Understand your strengths, values and development areas",
      "Respond constructively under pressure",
      "Build rapport and collaborate across teams",
      "Conduct yourself professionally in meetings and correspondence",
      "Plan, prioritise and solve problems with structure",
    ],
    curriculum: {
      kind: "modules",
      title: "Curriculum",
      items: [
        { title: "Self-awareness", topics: "Strengths, development areas, personal values and professional goals." },
        { title: "Emotional intelligence", topics: "Emotional regulation, empathy and responding constructively." },
        { title: "Interpersonal skills", topics: "Rapport, listening, collaboration and relationship-building." },
        { title: "Workplace etiquette", topics: "Professional conduct, meetings, email etiquette and business manners." },
        { title: "Time management", topics: "Prioritisation, planning, productivity and accountability." },
        { title: "Problem-solving", topics: "Critical thinking, structured analysis and practical decision-making." },
        { title: "Teamwork", topics: "Team roles, collaboration and constructive feedback." },
        { title: "Professional presence", topics: "Confidence, body language, personal presentation and credibility." },
      ],
    },
    assessment: [
      "Role-play",
      "Teamwork exercises",
      "Scenario-based problem-solving",
      "Self-reflection",
      "Trainer feedback",
    ],
    facts: [classroomFact],
    related: ["communication-spoken-english", "leadership-management", "professional-launchpad"],
  },
  {
    slug: "leadership-management",
    navLabel: "Leadership & Management",
    title: "Leadership & Management",
    headline: "Lead with clarity, judgement and accountability.",
    summary:
      "Strengthen leadership presence, decision-making, delegation, conflict resolution, team management and accountability.",
    intro: [
      "Stepping into leadership changes what success looks like: results now come through other people.",
      "This programme prepares emerging and established leaders to motivate teams, make sound decisions, hold difficult conversations and lead change — through simulations and case studies grounded in real workplace situations. A corporate version with organisation-specific challenges and peer coaching is available for teams.",
    ],
    category: "leadership",
    image: photos.leadershipBriefing,
    imageAlt: "A professional in a suit standing at his office desk",
    audience: [
      "First-time managers and team leads",
      "High-potential professionals preparing for leadership roles",
      "Experienced managers seeking a structured reset",
    ],
    outcomes: [
      "Understand your leadership style and values",
      "Delegate, coach and build trust within a team",
      "Make and communicate decisions with sound judgement",
      "Handle conflict and difficult conversations",
      "Lead performance conversations and change initiatives",
    ],
    curriculum: {
      kind: "modules",
      title: "Curriculum",
      items: [
        { title: "Leadership foundations", topics: "Leadership styles, values, credibility and responsibility." },
        { title: "Self-leadership", topics: "Goals, discipline, resilience and accountability." },
        { title: "Team leadership", topics: "Motivation, delegation, coaching and trust." },
        { title: "Decision-making", topics: "Problem definition, alternatives, risk and judgement." },
        { title: "Conflict management", topics: "Difficult conversations, negotiation and resolution." },
        { title: "Performance management", topics: "Objectives, feedback, performance conversations and follow-through." },
        { title: "Strategic thinking", topics: "Business awareness, priorities and systems thinking." },
        { title: "Change leadership", topics: "Stakeholder communication, adaptation and implementation." },
      ],
    },
    assessment: [
      "Team simulations",
      "Leadership case studies",
      "Decision-making exercises",
      "Feedback conversations",
      "An individual leadership development plan",
    ],
    facts: [classroomFact],
    related: ["soft-skills-professional-effectiveness", "communication-spoken-english"],
  },
  {
    slug: "career-readiness-employability",
    navLabel: "Career Readiness & Employability",
    title: "Career Readiness & Employability",
    headline: "Into your next role, prepared.",
    summary:
      "Prepare for interviews, group discussions, CV development, workplace communication and the transition into a new professional role.",
    intro: [
      "Moving into a first or new role is one of the biggest transitions in a career. Preparation makes it far smoother.",
      "This focused programme helps learners plan their direction, perform in interviews and group discussions, and arrive at work ready for what is expected in the first ninety days.",
    ],
    category: "career",
    image: photos.careerInterview,
    imageAlt: "A confident young professional in a suit",
    audience: [
      "Fresh graduates entering the job market",
      "Professionals returning to work or changing direction",
    ],
    outcomes: [
      "A clear view of your strengths and target roles",
      "Confident, structured interview answers using the STAR method",
      "Effective participation in group discussions",
      "Understanding of corporate expectations and professionalism",
      "A plan for your first 90 days in a new role",
    ],
    curriculum: {
      kind: "modules",
      title: "Curriculum",
      items: [
        { title: "Career planning", topics: "Strengths, interests, career goals and role research." },
        { title: "Interview skills", topics: "Common questions, STAR responses and mock interviews." },
        { title: "Group discussions", topics: "Reasoning, listening, structure and confident participation." },
        { title: "Workplace transition", topics: "Corporate expectations, professionalism and adaptability." },
        { title: "First 90 days", topics: "Learning goals, stakeholder relationships and professional habits." },
      ],
    },
    assessment: ["Mock interviews", "Group discussion practice", "Trainer feedback"],
    facts: [classroomFact],
    related: ["communication-spoken-english", "professional-launchpad", "soft-skills-professional-effectiveness"],
  },
  {
    slug: "professional-launchpad",
    navLabel: "The Professional Launchpad",
    title: "The Professional Launchpad",
    headline: "Our signature finishing school programme.",
    summary:
      "A combined technical and professional development journey for graduates and early-career professionals — from workplace foundations to a technical specialisation and a final capstone.",
    intro: [
      "The Professional Launchpad brings everything KTS stands for into one structured journey.",
      "Learners build professional foundations, communication and workplace effectiveness before moving into a defined technical specialisation, and finish by demonstrating their readiness through mock interviews, project presentations and workplace simulations.",
    ],
    category: "signature",
    image: photos.launchpadGraduates,
    imageAlt: "A graduate adjusting his graduation cap",
    audience: [
      "Graduates preparing for their first professional role",
      "Early-career professionals who want a structured reset",
      "Learners who want technical and professional skills together",
    ],
    outcomes: [
      "Professional conduct, self-awareness and career direction",
      "Business English, writing and presentation confidence",
      "Teamwork, problem-solving and time management",
      "A defined technical specialisation, such as an SAP module",
      "Demonstrated readiness through a capstone and final assessment",
    ],
    curriculum: {
      kind: "phases",
      title: "The journey",
      items: [
        { title: "Professional Foundations", topics: "Workplace etiquette, self-awareness, personal effectiveness and career planning." },
        { title: "Communication Mastery", topics: "Business English, professional writing, presentations and group discussions." },
        { title: "Workplace Effectiveness", topics: "Teamwork, problem-solving, time management and collaboration." },
        { title: "Technical Specialisation", topics: "A defined SAP module or another selected business-technology track." },
        { title: "Career Readiness & Capstone", topics: "Mock interviews, project presentations, workplace simulations and final assessment." },
      ],
    },
    assessment: ["Mock interviews", "Project presentations", "Workplace simulations", "Final assessment"],
    facts: [classroomFact],
    notes: [sapIntegrityNote],
    related: ["sap-functional-ts-fr", "communication-spoken-english", "career-readiness-employability"],
  },

  /* ---------------- Career-stage programmes (existing menu) ---------------- */
  {
    slug: "sap-functional-ts-ep",
    navLabel: "SAP Functional TS - EP",
    title: "SAP Functional Transformation Specialist — Experienced Professionals",
    headline: "Turn domain expertise into SAP functional capability.",
    summary:
      "For experienced domain professionals moving into SAP functional work, specialising in Finance, Treasury, Supply Chain or Production processes.",
    intro: [
      "You already understand how the business runs. This programme helps experienced domain professionals translate that understanding into SAP functional capability.",
      "Learners specialise in Finance, Treasury, Supply Chain or Production processes and work through the full enterprise process — from organisational structure and master data to integration and a documented capstone.",
    ],
    category: "pathway",
    pathway: "experienced-professionals",
    image: photos.experiencedProfessionals,
    imageAlt: "A smiling experienced professional in a blazer",
    audience: [
      "Finance, treasury, supply chain and production professionals",
      "Domain experts seeking a structured move into SAP functional roles",
    ],
    outcomes: [
      "Knowledge of enterprise financial accounting and reporting in ERP systems",
      "A 360-degree view of business processes across industries",
      "The ability to design solutions for complex process requirements",
      "Awareness of current technology supporting enterprise functions",
    ],
    curriculum: { kind: "modules", title: "Curriculum framework", items: sapModules },
    assessment: ["Practical system tasks", "Conceptual assessment", "Capstone project review"],
    facts: [classroomFact, { label: "Specialisations", value: "Finance, Treasury, Supply Chain or Production" }],
    notes: [sapIntegrityNote],
    related: ["sap-functional-ts-si", "leadership-management", "communication-spoken-english"],
  },
  {
    slug: "sap-functional-ts-fr",
    navLabel: "SAP Functional TS - FR",
    title: "SAP Functional Transformation Specialist — Freshers",
    headline: "Become the bridge between business needs and technology.",
    summary:
      "For freshers and those with up to two years' experience who want to build a foundation as SAP functional professionals.",
    intro: [
      "SAP functional professionals act as the bridge between business needs and technology solutions. They analyse business processes and configure SAP to meet an organisation's requirements.",
      "This programme builds that foundation for freshers — specialising in areas such as Finance, Supply Chain, Human Resources or Sales — through structured classroom instruction, guided system practice and realistic business scenarios.",
    ],
    category: "pathway",
    pathway: "fresher-and-experienced",
    image: photos.classroomSeminar,
    imageAlt: "A trainer in a suit presenting from a tablet",
    audience: [
      "Fresh graduates in commerce, engineering, management and related fields",
      "Professionals with up to two years' experience",
    ],
    outcomes: [
      "Knowledge of enterprise financial accounting and reporting in ERP systems",
      "Understanding of business processes across industries",
      "Hands-on familiarity with SAP navigation and functional configuration",
      "A documented capstone business scenario",
    ],
    curriculum: { kind: "modules", title: "Curriculum framework", items: sapModules },
    assessment: ["Practical system tasks", "Conceptual assessment", "Capstone project review"],
    facts: [classroomFact],
    notes: [sapIntegrityNote],
    related: ["professional-launchpad", "communication-spoken-english", "career-readiness-employability"],
  },
  {
    slug: "sap-abap-on-cloud",
    navLabel: "SAP ABAP on Cloud",
    title: "SAP ABAP on Cloud",
    headline: "Build for the SAP ecosystem as it moves to the cloud.",
    summary:
      "Develop the skills to build scalable, flexible solutions with ABAP — the programming language behind many SAP applications — in a cloud context.",
    intro: [
      "SAP ABAP (Advanced Business Application Programming) is the backbone of many SAP applications, enabling customisation and development of business processes within the SAP ecosystem.",
      "With the shift towards cloud-based solutions, ABAP on Cloud extends these capabilities to SAP's cloud platform — allowing developers to create, deploy and manage applications that meet the demands of modern businesses.",
    ],
    category: "pathway",
    pathway: "fresher-and-experienced",
    image: photos.sapSystems,
    imageAlt: "A confident young professional in a blue shirt",
    audience: [
      "Graduates with an interest in programming and enterprise systems",
      "Professionals with up to two years' experience moving into SAP development",
    ],
    outcomes: [
      "Future-proof development skills for the SAP ecosystem",
      "Expanded expertise across on-premise and cloud development",
      "Flexibility to work on modern, cloud-based SAP solutions",
      "Practical development experience through guided exercises",
    ],
    curriculum: {
      kind: "focus",
      title: "Programme focus",
      items: [
        { title: "ABAP in the SAP landscape", topics: "How ABAP enables customisation and development of business processes in SAP." },
        { title: "Cloud development", topics: "Extending ABAP capabilities to SAP's cloud platform." },
        { title: "Build, deploy and manage", topics: "Creating, deploying and managing applications for modern business needs." },
        { title: "Guided practice", topics: "Hands-on exercises and a practical development scenario." },
      ],
    },
    facts: [classroomFact],
    notes: [sapIntegrityNote],
    related: ["sap-functional-ts-fr", "citizen-developer", "career-readiness-employability"],
  },
  {
    slug: "citizen-developer",
    navLabel: "Citizen Developer",
    title: "Citizen Developer",
    headline: "Solve real problems with low-code and no-code tools.",
    summary:
      "Learn to design and build functional applications with low-code and no-code platforms — no formal programming background required.",
    intro: [
      "A citizen developer creates, develops or maintains applications and tools using low-code or no-code platforms, often without formal training in software development.",
      "This programme trains learners to use user-friendly interfaces and pre-built components to design and build functional applications — taking an active role in solving problems within an organisation.",
    ],
    category: "pathway",
    pathway: "fresher-and-experienced",
    image: photos.citizenDeveloper,
    imageAlt: "A professional in a suit working on a laptop",
    audience: [
      "Graduates and early-career professionals from any discipline",
      "Business users who want to build their own solutions",
    ],
    outcomes: [
      "Create custom solutions tailored to specific business needs",
      "Prototype and test new ideas quickly",
      "Iterate and refine solutions faster",
      "A stronger professional profile and broader career options",
    ],
    curriculum: {
      kind: "focus",
      title: "Programme focus",
      items: [
        { title: "Low-code and no-code foundations", topics: "User-friendly interfaces and pre-built components." },
        { title: "Designing applications", topics: "Turning a business problem into a functional application." },
        { title: "Rapid prototyping", topics: "Testing ideas quickly and refining solutions through iteration." },
        { title: "Applied project", topics: "Building a working solution to a realistic organisational challenge." },
      ],
    },
    facts: [classroomFact],
    related: ["sap-abap-on-cloud", "soft-skills-professional-effectiveness", "career-readiness-employability"],
  },
  {
    slug: "sap-functional-ts-si",
    navLabel: "SAP Functional TS - SI",
    title: "SAP Functional Transformation Specialist — Second Innings",
    headline: "A strong return to a professional career.",
    summary:
      "A structured SAP functional programme with an ERP Finance focus for women returning to the workforce.",
    intro: [
      "The Second Innings Program exists to empower and support women throughout their professional journeys — whether re-entering the workforce, seeking meaningful work or building new expertise.",
      "This programme focuses on ERP Finance: the use of technology and digital solutions to manage financial services and processes. Training, coaching and support are provided so that learners can make a strong comeback to the industry.",
    ],
    category: "pathway",
    pathway: "second-innings-program",
    image: photos.secondInnings,
    imageAlt: "An experienced professional woman in a white blazer at her desk",
    audience: [
      "Women returning to work after a career break",
      "Women seeking to strengthen or redirect their expertise",
    ],
    outcomes: [
      "Knowledge of enterprise financial accounting and reporting in ERP systems",
      "Understanding of business processes across industries",
      "The ability to work through complex financial accounting scenarios",
      "Renewed confidence for the modern workplace",
    ],
    curriculum: { kind: "modules", title: "Curriculum framework", items: sapModules },
    assessment: ["Practical system tasks", "Conceptual assessment", "Capstone project review"],
    facts: [classroomFact, { label: "Focus", value: "ERP Finance" }],
    notes: [sapIntegrityNote],
    related: ["second-innings-business-management", "communication-spoken-english", "career-readiness-employability"],
  },
  {
    slug: "second-innings-business-management",
    navLabel: "Second Innings Business Management",
    title: "Second Innings — Business Management",
    headline: "Lead across the dimensions of a growing business.",
    summary:
      "A business management programme for women returning to work, covering business development, resourcing, partnerships and brand strategy.",
    intro: [
      "Business management is the work of organising, leading and controlling a business's resources, operations and activities to achieve its goals.",
      "This Second Innings programme prepares women to contribute across business dimensions — strategy, resource planning, hiring, customer insight, partnerships and brand growth.",
    ],
    category: "pathway",
    pathway: "second-innings-program",
    image: photos.businessManagement,
    imageAlt: "A professional woman at her desk with a laptop",
    audience: [
      "Women returning to work after a career break",
      "Women seeking a broader business management role",
    ],
    outcomes: [
      "A deep understanding of business development, from opportunity to strategic growth",
      "Workforce planning and resource allocation",
      "Sourcing, evaluating and hiring the right candidates",
      "Identifying clients, markets and partnerships",
      "Developing comprehensive brand strategies",
    ],
    curriculum: {
      kind: "focus",
      title: "Programme focus",
      items: [
        { title: "Business development", topics: "Identifying new opportunities and driving strategic growth." },
        { title: "Resource planning", topics: "Overseeing staffing needs and planning resources accordingly." },
        { title: "Talent acquisition", topics: "Evaluating, sourcing, attracting and hiring the right candidates." },
        { title: "Partnerships", topics: "Identifying potential clients, markets and partners, and cultivating relationships." },
        { title: "Brand strategy", topics: "Customer insight and strategies for brand growth." },
      ],
    },
    facts: [classroomFact],
    related: ["sap-functional-ts-si", "leadership-management", "communication-spoken-english"],
  },
];

/* ---------------- Pathways (existing "Program" menu groups) ---------------- */

export interface Pathway {
  slug: PathwaySlug;
  /** Label exactly as in the existing menu. */
  label: string;
  headline: string;
  summary: string;
  image: ProgrammeImage;
  imageAlt: string;
  programmeSlugs: string[];
}

export const pathways: Pathway[] = [
  {
    slug: "experienced-professionals",
    label: "Experienced Professionals",
    headline: "Bring your domain expertise into enterprise transformation.",
    summary:
      "For professionals with established domain experience in finance, treasury, supply chain or production who want to move into SAP functional work.",
    image: photos.experiencedProfessionals,
    imageAlt: "A smiling experienced professional in a blazer",
    programmeSlugs: ["sap-functional-ts-ep"],
  },
  {
    slug: "fresher-and-experienced",
    label: "Freshers / 0-2 Year Experienced",
    headline: "Start your career with skills employers recognise.",
    summary:
      "For fresh graduates and early-career professionals building a foundation in SAP functional work, cloud development or low-code solutions.",
    image: photos.launchpadGraduates,
    imageAlt: "A graduate adjusting his graduation cap",
    programmeSlugs: ["sap-functional-ts-fr", "sap-abap-on-cloud", "citizen-developer"],
  },
  {
    slug: "second-innings-program",
    label: "Second Innings Program",
    headline: "A structured, supported return to professional life.",
    summary:
      "For women re-entering the workforce, seeking meaningful work or strengthening their expertise — with training, coaching and support at every step.",
    image: photos.secondInnings,
    imageAlt: "An experienced professional woman in a white blazer at her desk",
    programmeSlugs: ["sap-functional-ts-si", "second-innings-business-management"],
  },
];

/* ---------------- Helpers ---------------- */

export function programmeHref(p: Programme): string {
  return `/courses/${p.slug}`;
}

export function getProgramme(slug: string): Programme | undefined {
  return programmes.find((p) => p.slug === slug);
}

export function getPathway(slug: string): Pathway | undefined {
  return pathways.find((p) => p.slug === slug);
}

/** Everything outside the career-stage pathways: the add-ons plus the Launchpad. */
export const catalogueProgrammes = programmes.filter((p) => !p.pathway);
export const pathwayProgrammeList = programmes.filter((p) => p.pathway);

/** A finishing school add-on: included free with every career-stage programme, never taken on its own. */
export function isAddOn(p: Programme): boolean {
  return !p.pathway && p.category !== "signature";
}
export const addOnProgrammes = programmes.filter(isAddOn);
/** The Professional Launchpad: the signature finishing school programme. */
export const signatureProgramme = programmes.find((p) => p.category === "signature")!;

export const ADD_ON_LABEL = "Free finishing school add-on";
/** How add-ons are offered, in one phrase, for badges and fee fields. */
export const ADD_ON_TERMS = "Included free with every career-stage programme";

/** Short category labels used on cards and badges. */
export const categoryLabels: Record<ProgrammeCategory, string> = {
  sap: "SAP & Enterprise",
  communication: "Communication",
  "soft-skills": "Soft Skills",
  leadership: "Leadership",
  career: "Career Readiness",
  signature: "Signature programme",
  pathway: "Career-stage programme",
};

/** Badge text for a card: pathway name, "Free add-on · Communication" or "Signature programme". */
export function programmeBadge(p: Programme): string {
  if (p.pathway) return getPathway(p.pathway)?.label ?? categoryLabels.pathway;
  if (isAddOn(p)) return `Free add-on · ${categoryLabels[p.category]}`;
  return categoryLabels[p.category];
}

export function pathwayProgrammes(pathway: Pathway): Programme[] {
  return pathway.programmeSlugs.map((s) => getProgramme(s)).filter((p): p is Programme => Boolean(p));
}

/** Options for the enquiry form's "Programme of interest" field. */
export const enquiryProgrammeOptions = [
  ...pathways.flatMap((pw) =>
    pathwayProgrammes(pw).map((p) => ({ value: p.slug, label: p.navLabel, group: `Career stage: ${pw.label}` })),
  ),
  // Add-ons are not listed: they come free with every career-stage programme.
  { value: signatureProgramme.slug, label: signatureProgramme.title, group: "Signature programme" },
  { value: "corporate-training", label: "Corporate training for my organisation", group: "Other" },
  { value: "not-sure", label: "Not sure yet — I'd like guidance", group: "Other" },
];
