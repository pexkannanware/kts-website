import { photos } from "@/images";
import type { IconName } from "@/components/ui/Icon";
import type { ProgrammeCategory } from "./programmes";

/* ------------------------------------------------------------------
   Site copy. Programme-specific content lives in programmes.ts.
   Nothing here states fees, durations, placements or credentials
   that have not been confirmed.
------------------------------------------------------------------- */

export const categoryIcons: Record<ProgrammeCategory, IconName> = {
  sap: "sap",
  communication: "communication",
  "soft-skills": "soft-skills",
  leadership: "leadership",
  career: "career",
  signature: "signature",
  pathway: "career",
};

/* ---------------- Home ---------------- */

export const promisePillars = [
  {
    title: "Learn with purpose",
    body: "Structured curricula with clear objectives, so every session moves you towards a defined outcome.",
  },
  {
    title: "Communicate with confidence",
    body: "Speaking, writing and presenting skills practised in a real classroom, with real listeners.",
  },
  {
    title: "Lead with impact",
    body: "The judgement, behaviour and leadership presence that turn knowledge into results at work.",
  },
];

export const differentiators: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "practical",
    title: "Practical, workplace-oriented learning",
    body: "Realistic business scenarios, case studies, role-plays and guided practice — not lectures alone.",
  },
  {
    icon: "soft-skills",
    title: "Technical and professional skills together",
    body: "Every career-stage programme includes free finishing school add-ons in communication, soft skills, leadership and career readiness.",
  },
  {
    icon: "assessment",
    title: "Structured learning journeys",
    body: "A clear curriculum with objectives, practical assignments, assessments and feedback.",
  },
  {
    icon: "feedback",
    title: "Personal mentoring",
    body: "Trainers — our Gurus — help you identify strengths, work on development areas and follow an individual plan.",
  },
  {
    icon: "book",
    title: "In-person classroom training",
    body: "Practice, feedback and discussion happen face to face, the way they do at work.",
  },
  {
    icon: "career",
    title: "For every career stage",
    body: "Programmes for fresh graduates, experienced professionals, women returning to work and corporate teams in Chennai.",
  },
];

/* ---------------- Who we serve ---------------- */

export type Accent = "violet" | "tangerine" | "sun" | "indigo";
export type AudienceId = "graduates" | "professionals" | "returning" | "corporate";

export interface Audience {
  id: AudienceId;
  icon: IconName;
  accent: Accent;
  title: string;
  tagline: string;
  intro: string;
  helps: string[];
  programmeSlugs: string[];
  profile: string;
  image: string;
  imageAlt: string;
}

export const audiences: Audience[] = [
  {
    id: "graduates",
    icon: "signature",
    accent: "tangerine",
    title: "Fresh graduates",
    tagline: "Enter the job market prepared.",
    intro:
      "Graduates and early-career professionals with up to two years' experience. We combine a technical specialisation with the professional skills that help you get hired and settle in well.",
    helps: [
      "Choose a technical direction — SAP functional, ABAP on Cloud or low-code development",
      "Combine technical training with communication and workplace skills",
      "Practise interviews, presentations and real workplace situations",
      "Plan your first 90 days in a new role",
    ],
    programmeSlugs: ["sap-functional-ts-fr", "sap-abap-on-cloud", "citizen-developer", "professional-launchpad"],
    profile: "fresh-graduate",
    image: photos.launchpadGraduates,
    imageAlt: "A graduate adjusting his graduation cap",
  },
  {
    id: "professionals",
    icon: "career",
    accent: "violet",
    title: "Experienced professionals",
    tagline: "Turn experience into your next role.",
    intro:
      "Professionals seeking a career transition or a step up in responsibility. We build on the domain experience you already have.",
    helps: [
      "Turn domain experience in finance, supply chain or production into SAP functional capability",
      "Prepare for leadership and people-management responsibilities",
      "Strengthen presentation, writing and meeting skills",
      "Move into a new role with a structured, assessed pathway",
    ],
    programmeSlugs: ["sap-functional-ts-ep"],
    profile: "working-professional",
    image: photos.serveProfessional,
    imageAlt: "A professional woman in a blazer at her desk",
  },
  {
    id: "returning",
    icon: "refresh",
    accent: "sun",
    title: "Women returning to work",
    tagline: "A strong second innings.",
    intro:
      "Our Second Innings Program supports women re-entering the workforce, seeking meaningful work or strengthening their expertise — with training, coaching and support at every step.",
    helps: [
      "Rebuild confidence for the modern workplace",
      "Gain ERP Finance or business management capability",
      "Learn alongside others making the same return",
      "Step back into work with a structured, supported plan",
    ],
    programmeSlugs: ["sap-functional-ts-si", "second-innings-business-management"],
    profile: "returning-professional",
    image: photos.secondInnings,
    imageAlt: "An experienced professional woman in a white blazer at her desk",
  },
  {
    id: "corporate",
    icon: "building",
    accent: "indigo",
    title: "Corporate teams",
    tagline: "Develop people. Strengthen teams.",
    intro:
      "Companies and institutions seeking customised training. We design programmes around your objectives, your people and your schedule.",
    helps: [
      "Business communication and presentation skills for teams",
      "First-time manager and emerging leader development",
      "Graduate induction programmes for new joiners",
      "SAP and enterprise application training",
    ],
    programmeSlugs: [],
    profile: "corporate",
    image: photos.serveOrganisations,
    imageAlt: "Corporate trainees in a conference room",
  },
];

/** Accent colour per programme, used on cards and course pages. */
export function programmeAccent(p: { category: ProgrammeCategory; pathway?: string }): Accent {
  if (p.pathway === "experienced-professionals") return "violet";
  if (p.pathway === "fresher-and-experienced") return "tangerine";
  if (p.pathway === "second-innings-program") return "sun";
  return ({ communication: "tangerine", "soft-skills": "violet", leadership: "indigo", career: "sun", signature: "violet", sap: "violet", pathway: "violet" } as const)[p.category];
}

/* ---------------- People ---------------- */

export const leadership = [
  { name: "Krishna Kumar", role: "Managing Director", photo: "krishnaKumar" as const },
];

export const gurus = [
  { name: "Senthamarai Kannan", role: "Guru", expertise: "SAP - Finance/Controlling", photo: "senthamaraiKannan" as const },
  { name: "Loganathan", role: "Guru", expertise: "SAP - Plant Maintenance", photo: "loganathan" as const },
  { name: "Sivaranjani", role: "Guru", expertise: "SAP - Treasury and Risk Management", photo: "sivaranjani" as const },
];

/* ---------------- Selection & transformation (career-stage programmes) ---------------- */

export const selectionSteps: { title: string; body: string; icon: IconName }[] = [
  { title: "Application", body: "Apply for the programme that fits your goals.", icon: "assessment" },
  { title: "Selection", body: "Your profile is reviewed for readiness and fit.", icon: "soft-skills" },
  { title: "Interview", body: "A conversation with our team about your background.", icon: "chat" },
  { title: "Onboard", body: "Join your batch and set your learning plan.", icon: "building" },
  { title: "KTS Program", body: "Structured training, practice and assessment.", icon: "book" },
  { title: "Transformation Specialist", body: "Complete the programme as a TS.", icon: "signature" },
];

export const transformationJourney = {
  title: "Transformation journey",
  start: { title: "Articled Transformation Specialist", short: "ATS", note: "Onboarded as articled staff" },
  phases: [
    {
      label: "Phase 1",
      months: "Month 1 to 3",
      stage: "Intermediate",
      body: "Shadow support and training on real-time projects.",
    },
    {
      label: "Phase 2",
      months: "Month 4 to 6",
      stage: "Final",
      body: "Exposure to real-time projects and clients.",
    },
  ],
  end: { title: "Transformation Specialist", short: "TS", note: "Graduate" },
  footnote: "There is an assessment after the completion of each stage.",
};

/* ---------------- Our approach ---------------- */

/** The five pillars of KTS, shown on the temple. */
export const ktsPillars: { icon: IconName; title: string; motto: string }[] = [
  { icon: "layers", title: "Domain", motto: "Know your field in depth" },
  { icon: "sap", title: "Technology", motto: "Use the tools of modern work" },
  { icon: "building", title: "Industry", motto: "See how business really runs" },
  { icon: "career", title: "Professionalism", motto: "Earn trust through conduct" },
  { icon: "shield", title: "Value system", motto: "Do what is right, every time" },
];

/** How the pillars are taught. */
export const teachingMethods: { icon: IconName; title: string; body: string; examples: string[] }[] = [
  {
    icon: "practical",
    title: "Practical training",
    body: "Every concept is followed by practice. You work through exercises and guided tasks with a trainer beside you, not a video.",
    examples: ["Guided SAP system tasks", "Speaking and writing exercises", "Real business case studies"],
  },
  {
    icon: "simulation",
    title: "Simulations",
    body: "You rehearse the situations you will face at work — in a safe room where mistakes are part of learning.",
    examples: ["Mock interviews and group discussions", "Mock meetings and role-plays", "Team and leadership simulations"],
  },
  {
    icon: "project",
    title: "Projects",
    body: "You apply what you learn to a complete piece of work, then document and present it.",
    examples: ["Capstone business-process projects", "Applied low-code builds", "Project presentations"],
  },
  {
    icon: "feedback",
    title: "Feedback",
    body: "Trainers observe your practice and give specific, constructive feedback while it can still change the outcome.",
    examples: ["Trainer feedback in every session", "Peer feedback", "Self-reflection and an individual learning plan"],
  },
  {
    icon: "assessment",
    title: "Assessment",
    body: "Progress is measured, not assumed. You see where you started, where you are and what to work on next.",
    examples: ["Practical and conceptual assessments", "Recorded presentations", "Before-and-after evaluations"],
  },
];

export const learningCycle = [
  { step: "Understand", body: "Build foundational knowledge and concepts." },
  { step: "Practise", body: "Apply learning through exercises, projects and simulations." },
  { step: "Perform", body: "Demonstrate skills in realistic situations." },
  { step: "Reflect", body: "Receive feedback and identify development areas." },
  { step: "Improve", body: "Practise again and measure progress." },
];

export const classroomMoments = [
  { title: "Guided system practice", body: "Work through SAP tasks and business scenarios with a trainer alongside you." },
  { title: "Role-plays and simulations", body: "Rehearse interviews, meetings, feedback conversations and team challenges." },
  { title: "Presentations, in person", body: "Stand up, present and receive feedback from trainers and peers." },
  { title: "Case studies and discussion", body: "Analyse real business situations together and learn to articulate your view." },
];

/* ---------------- About ---------------- */

export const vision = "To become a trusted institution for professional development, career readiness and leadership learning.";
export const mission =
  "To equip learners with relevant knowledge, practical capabilities and professional confidence through accessible, structured and outcome-focused learning programmes.";

export const values = [
  { title: "Excellence", body: "High standards in teaching, learning and learner support." },
  { title: "Integrity", body: "Honest communication about programme content, credentials and career outcomes." },
  { title: "Practical learning", body: "An emphasis on application, practice and continuous improvement." },
  { title: "Respect", body: "An inclusive environment where every learner can participate and grow." },
  { title: "Lifelong learning", body: "Curiosity, adaptability and continued professional development." },
];

export const mentoring = [
  {
    title: "Classroom mentoring",
    body: "Traditional and modern teaching methods combined with interactive exercises, examples, role-play and group discussion.",
  },
  {
    title: "Customised mentoring",
    body: "Attention to the specific requirements of each learner — their strengths, development areas and goals.",
  },
  {
    title: "Feedback in the moment",
    body: "Gurus observe practice as it happens and give specific, constructive feedback.",
  },
  {
    title: "Individual learning plans",
    body: "Learners and Gurus identify strengths, address development areas and track progress together.",
  },
];

export const recognitions = [
  {
    authority: "Government of India · Ministry of Commerce & Industry",
    title: "DPIIT Startup Recognition",
    facts: [
      { label: "Certificate no.", value: "DIPP89431" },
      { label: "Issued", value: "12 November 2021" },
      { label: "Valid up to", value: "11 August 2031" },
    ],
  },
  {
    authority: "Government of India · Ministry of MSME",
    title: "MSME Udyam Registration",
    facts: [
      { label: "Registration no.", value: "UDYAM-TN-08-0028462" },
      { label: "Registered", value: "27 October 2021" },
      { label: "Type", value: "Micro · Services" },
    ],
  },
];

/* ---------------- Corporate training ---------------- */

export const corporateSegments: { icon: IconName; title: string; body: string; offers: string[] }[] = [
  {
    icon: "building",
    title: "Companies",
    body: "Training for new joiners, teams and managers, aligned with your workforce development goals.",
    offers: [
      "Business communication and presentation skills",
      "Team effectiveness and collaboration",
      "First-time manager and emerging leader development",
      "Professional etiquette and customer interaction",
      "SAP and enterprise application training",
    ],
  },
  {
    icon: "shield",
    title: "Institutions",
    body: "Customised workshops for staff and leadership teams at training institutes, associations and other organisations.",
    offers: [
      "Customised workshops for specific needs",
      "Graduate induction programmes",
      "Leadership and communication workshops",
      "Multi-session learning journeys",
    ],
  },
];

export const corporateProcess = [
  { title: "Understand", body: "Your learning objectives and the people taking part." },
  { title: "Diagnose", body: "Skill gaps and programme priorities." },
  { title: "Design", body: "A customised curriculum and delivery plan." },
  { title: "Deliver", body: "Interactive sessions and practical exercises." },
  { title: "Assess", body: "Learning outcomes, with agreed feedback." },
];

export const corporateFormats = ["Classroom workshops", "Virtual training", "Hybrid programmes", "Multi-session learning journeys"];

/* ---------------- Contact & enrolment ---------------- */

export const enrolmentSteps = [
  { title: "Send an enquiry", body: "Fill in the short enquiry form. It takes about two minutes." },
  { title: "Talk to a counsellor", body: "We call you to understand your background and goals, and recommend a suitable programme." },
  { title: "Get batch details", body: "We share the current classroom schedule, fees and admission details in writing." },
  { title: "Enrol and begin", body: "Confirm your seat and start learning in the classroom with your batch." },
];

export const corporateEnquirySteps = [
  { title: "Send your request", body: "Tell us about your organisation, the participants and your objectives." },
  { title: "Discuss your needs", body: "We meet or call to understand your priorities and the skill gaps to address." },
  { title: "Receive a proposal", body: "We share a customised curriculum, delivery plan and commercial proposal." },
  { title: "Deliver and assess", body: "We run the programme and review learning outcomes with you." },
];

export const faqs = [
  {
    q: "Where are KTS classes held?",
    a: "KTS is a finishing school in Chennai. Programmes are delivered primarily in person, in the classroom, so that practice, feedback and discussion happen face to face. Our team will confirm the venue and format for your chosen batch.",
  },
  {
    q: "What are the free finishing school add-ons?",
    a: "Every career-stage programme — SAP Functional TS (EP, FR and SI), SAP ABAP on Cloud, Citizen Developer and Second Innings Business Management — includes four finishing school add-ons at no extra cost: Communication & Spoken English, Soft Skills & Professional Effectiveness, Leadership & Management, and Career Readiness & Employability. They finish your technical training with the professional skills employers look for.",
  },
  {
    q: "Can I join a finishing school add-on on its own?",
    a: "No. The add-ons are a free bonus that comes with our career-stage programmes, so you get them when you enrol in any of those programmes.",
  },
  {
    q: "Which programme is right for me?",
    a: "Tell us about your education, experience and goals in the enquiry form. A counsellor will call you and recommend a programme — there is no obligation to enrol.",
  },
  {
    q: "Where can I find fees and batch dates?",
    a: "Fees and schedules vary by programme and batch. Our team shares the current details with you directly after your enquiry.",
  },
  {
    q: "Do I need a technical background for SAP programmes?",
    a: "No programming background is needed for SAP functional programmes. Domain knowledge in finance, supply chain, sales or production helps, and we will advise you during counselling.",
  },
  {
    q: "Is the SAP programme an SAP certification?",
    a: "No. Programme completion is not an official SAP certification. The SAP product, release and practice environment for each batch are confirmed before you enrol.",
  },
  {
    q: "Does the course guarantee a job?",
    a: "No. Our programmes strengthen relevant knowledge and skills. Employment outcomes depend on individual performance, experience, employer requirements and market conditions.",
  },
];
