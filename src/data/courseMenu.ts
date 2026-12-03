import { addOnProgrammes, pathways, pathwayProgrammes, programmeHref, signatureProgramme } from "./programmes";

/**
 * The Courses dropdown: career-stage programmes, the finishing school
 * add-ons included free with them, and the signature Professional Launchpad.
 * Built on the server and passed to the Header as plain data, so the full
 * programme catalogue is not shipped to the browser.
 */
export interface CourseMenu {
  careerStage: { label: string; href: string; items: { label: string; href: string }[] }[];
  addOns: { label: string; href: string }[];
  signature: { label: string; href: string; blurb: string };
}

export const courseMenu: CourseMenu = {
  careerStage: pathways.map((pw) => ({
    label: pw.label,
    href: `/courses#${pw.slug}`,
    items: pathwayProgrammes(pw).map((p) => ({ label: p.navLabel, href: programmeHref(p) })),
  })),
  addOns: addOnProgrammes.map((p) => ({ label: p.navLabel, href: programmeHref(p) })),
  signature: {
    label: signatureProgramme.navLabel,
    href: programmeHref(signatureProgramme),
    blurb: "Our signature finishing school programme for graduates.",
  },
};
