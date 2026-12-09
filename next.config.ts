import type { NextConfig } from "next";

/**
 * Redirects from earlier KTS sites to the current structure:
 * Home · Courses & Curriculum · Who We Serve · Our Approach · About Us ·
 * Corporate Training · Contact & Enrolment.
 */
const pathways = "experienced-professionals|fresher-and-experienced|second-innings-program";

const legacyRedirects = [
  /* Original site, served under /kts/… */
  { source: "/kts", destination: "/" },
  { source: "/kts/home", destination: "/" },
  { source: "/kts/about-us", destination: "/about" },
  { source: "/kts/apply-now", destination: "/contact" },
  { source: "/kts/contact-us", destination: "/contact" },
  { source: "/kts/govt-recog", destination: "/about#recognition" },
  { source: "/kts/program", destination: "/courses" },
  { source: "/kts/course-details", destination: "/courses" },
  { source: "/kts/team", destination: "/about#faculty" },
  { source: "/kts/sap-functional-ts-ep", destination: "/courses/sap-functional-ts-ep" },
  { source: "/kts/sap-functional-ts-fr", destination: "/courses/sap-functional-ts-fr" },
  { source: "/kts/sap-abap-on-cloud", destination: "/courses/sap-abap-on-cloud" },
  { source: "/kts/citizen-developer", destination: "/courses/citizen-developer" },
  { source: "/kts/sap-functional-ts-si", destination: "/courses/sap-functional-ts-si" },
  { source: "/kts/second-innings-business-management", destination: "/courses/second-innings-business-management" },
  { source: "/kts/:path*", destination: "/:path*" },

  /* Previous Next.js site */
  { source: "/courses/sap-enterprise-applications", destination: "/courses" },
  { source: "/programmes", destination: "/courses" },
  { source: "/programmes/:slug", destination: "/courses/:slug" },
  { source: `/:pathway(${pathways})/:slug`, destination: "/courses/:slug" },
  { source: "/experienced-professionals", destination: "/courses#experienced-professionals" },
  { source: "/fresher-and-experienced", destination: "/courses#fresher-and-experienced" },
  { source: "/second-innings-program", destination: "/courses#second-innings-program" },
  { source: "/gurus", destination: "/about#faculty" },
  { source: "/govt-recognition", destination: "/about#recognition" },

  /* Common aliases */
  { source: "/about-us", destination: "/about" },
  { source: "/contact-us", destination: "/contact" },
  { source: "/apply-now", destination: "/contact" },
  { source: "/enquire", destination: "/contact" },
  { source: "/enrol", destination: "/contact" },
  { source: "/program", destination: "/courses" },
  { source: "/approach", destination: "/our-approach" },
  { source: "/curriculum", destination: "/courses" },
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  /* Self-contained server in .next/standalone for the Docker image (see Dockerfile). */
  output: "standalone",
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    qualities: [70, 80, 85],
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "plus.unsplash.com",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return legacyRedirects.map((r) => ({ ...r, permanent: true }));
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      /* HTML pages: revalidate on every visit, so a deploy (e.g. a changed enquiry form) shows
         up immediately instead of browsers reusing the old page for hours. Hashed assets in
         /_next/static keep their long-lived immutable caching; files with an extension
         (robots.txt, images) are left alone. */
      { source: "/", headers: [{ key: "Cache-Control", value: "no-cache" }] },
      { source: "/:path((?!_next/|api/)[^.]+)", headers: [{ key: "Cache-Control", value: "no-cache" }] },
    ];
  },
};

export default nextConfig;
