import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import { contact, site } from "@/config/site";
import { courseMenu } from "@/data/courseMenu";
import JsonLd from "@/components/seo/JsonLd";
import { OG_IMAGE, organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import "./globals.css";

/* Poppins ExtraBold for headings (tight punctuation at heavy weights),
   Plus Jakarta Sans for body text. */
const display = Poppins({
  subsets: ["latin"],
  variable: "--font-display-face",
  weight: ["600", "700", "800"],
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans-face",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "KTS Finishing School Chennai | SAP Courses & Soft Skills Training",
    template: "%s | KTS Chennai",
  },
  description:
    "Finishing school in Chennai: in-person SAP and technology programmes for freshers, experienced professionals and women returning to work, with free spoken English, soft skills, leadership and interview training.",
  applicationName: site.name,
  keywords: [
    "finishing school in Chennai",
    "SAP training in Chennai",
    "SAP course in Chennai",
    "spoken English classes in Chennai",
    "soft skills training in Chennai",
    "leadership training Chennai",
    "corporate training in Chennai",
    "interview preparation Chennai",
    "career restart programme for women Chennai",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "education",
  formatDetection: { telephone: true, email: true, address: true },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "KTS Finishing School Chennai",
    description: site.description,
    locale: "en_IN",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
  alternates: { canonical: "/" },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
  other: {
    "geo.region": site.location.regionCode,
    "geo.placename": site.location.city,
  },
};

export const viewport: Viewport = {
  themeColor: "#29265f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-dvh bg-paper">
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        <Header phone={contact.phone} email={contact.email} courseMenu={courseMenu} />
        <main id="main">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
