/**
 * Photography registry — remote Unsplash images (Unsplash License, free for
 * commercial use) showing decently and professionally dressed Indian learners,
 * trainers and professionals. Each photo was checked visually; none are
 * Unsplash+ (paid) assets and none show third-party branding.
 * Replace with photography of the KTS classroom when available — keep the keys.
 */
const image = (id: string, width = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;

import shield from "./brand/kts-shield.png";
import logo from "./brand/kts-logo.png";
import logoLight from "./brand/kts-logo-light.png";
import heroProfessional from "./hero-professional.png";
import krishnaKumar from "./people/krishna-kumar.png";
import loganathan from "./people/loganathan.png";
import senthamaraiKannan from "./people/senthamarai-kannan.png";
import sivaranjani from "./people/sivaranjani.png";

export const photos = {
  /* Smiling young graduate in a suit — hero portrait */
  heroPortrait: image("photo-1589386417686-0d34b5903d23", 1400),
  /* Trainer in a suit presenting from a tablet */
  classroomSeminar: image("photo-1659353221405-29b7d087f9e5"),
  /* Learners collaborating around a conference table with laptops */
  classroomLab: image("photo-1781246212288-7fa538344718"),
  /* Cohort of young professionals in business attire */
  classroomWorkshop: image("photo-1789796720895-46d5b0c3adeb"),
  /* Student reading with focus */
  classroomDiscussion: image("photo-1617009762269-c062aaf6b3a0"),
  /* Smiling, confident young woman */
  communicationSpeaker: image("photo-1768221677463-191fc4e15690"),
  /* Smiling professional woman in a blazer */
  softskillsCollaboration: image("photo-1774850236254-f0aa024ca20c"),
  /* Professional in a suit standing at his office desk */
  leadershipBriefing: image("photo-1771244678811-50c22f17c791"),
  /* Smiling young professional in a suit */
  careerInterview: image("photo-1649433658557-54cf58577c68"),
  /* Young professional in a blue shirt, arms crossed */
  sapSystems: image("photo-1782323709687-43675cbddd46"),
  /* Graduate adjusting his graduation cap */
  launchpadGraduates: image("photo-1495995424756-6a5a3f9e7543"),
  /* Group of smiling college students */
  serveStudents: image("photo-1558023598-0afa967eac90"),
  /* Professional woman in a blazer at her desk */
  serveProfessional: image("photo-1770626894265-bdb99db109f1"),
  /* Corporate trainees in a conference room */
  serveOrganisations: image("photo-1776248783518-400b6d0da64c"),
  /* Experienced professional woman in a white blazer at her desk */
  secondInnings: image("photo-1770627016447-cb9d29ed0398"),
  /* Professional woman at her desk with a laptop */
  businessManagement: image("photo-1762341116897-921e2a52f7ff"),
  /* Professional in a suit working on a laptop */
  citizenDeveloper: image("photo-1771244688590-1e481dba1b5a"),
  /* Smiling professional in a blazer */
  experiencedProfessionals: image("photo-1778692258270-bc0e80e975c0"),
  /* Trainer in a checked blazer explaining with open hands */
  gurusMentoring: image("photo-1620246499878-1c1fce6d2998"),
  /* Books — texture image (no people) */
  notesClassroom: image("photo-1497633762265-9d179a990aa6"),
  /* Library — texture image (no people) */
  library: image("photo-1524995997946-a1c2e315a42f"),
};

/** shield: the KTS shield alone. logo / logoLight: shield with the FINISHING SCHOOL wordmark (light = for dark surfaces). */
export const brand = { shield, logo, logoLight };

/** Cut-out photography (transparent backgrounds) for hero compositions. */
export const cutouts = { heroProfessional };

export const people = { krishnaKumar, loganathan, senthamaraiKannan, sivaranjani };
