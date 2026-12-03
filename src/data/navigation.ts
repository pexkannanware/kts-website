/** Site navigation. The logo links to the home page, so there is no Home item. */
export const mainNav = [
  { label: "Courses & Curriculum", short: "Courses", href: "/courses" },
  { label: "Who We Serve", href: "/who-we-serve" },
  { label: "Our Approach", href: "/our-approach" },
  { label: "About Us", short: "About", href: "/about" },
  { label: "Corporate Training", href: "/corporate-training" },
] as const;

export const contactNav = { label: "Contact & Enrolment", short: "Enquire now", href: "/contact" } as const;
