import Link from "next/link";
import { contact, site, socials, whatsappHref } from "@/config/site";
import { contactNav, mainNav } from "@/data/navigation";
import { addOnProgrammes, pathwayProgrammeList, programmeHref, signatureProgramme } from "@/data/programmes";
import Icon from "@/components/ui/Icon";
import { ButtonLink, Container } from "@/components/ui/primitives";
import BrandMark from "./BrandMark";
import CopyrightYear from "./CopyrightYear";

export default function Footer() {
  return (
    <footer className="ring-motif bg-indigo-950 pb-24 text-white/80 md:pb-0">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block" aria-label="KTS — home">
              <BrandMark light variant="lockup" size="lg" />
            </Link>
            <p className="mt-6 max-w-sm font-serif text-xl leading-snug text-white">Building Skills. Shaping Professionals.</p>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-white/70">
              In-person classroom training in {site.location.city} by a DPIIT-recognised startup and registered MSME.
            </p>
          </div>

          <nav aria-label="Footer" className="grid gap-10 sm:grid-cols-2 lg:col-span-8 xl:grid-cols-4">
            <div>
              <h2 className="font-sans text-base font-bold tracking-normal text-sun">Explore</h2>
              <ul className="mt-4 space-y-3 text-base">
                {[...mainNav, contactNav].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-white hover:underline hover:underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-sans text-base font-bold tracking-normal text-sun">Career-stage programmes</h2>
              <ul className="mt-4 space-y-3 text-base">
                {pathwayProgrammeList.map((p) => (
                  <li key={p.slug}>
                    <Link href={programmeHref(p)} className="hover:text-white hover:underline hover:underline-offset-4">
                      {p.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="font-sans text-base font-bold tracking-normal text-sun">+ Free finishing school add-ons</h2>
              <ul className="mt-4 space-y-3 text-base">
                {addOnProgrammes.map((p) => (
                  <li key={p.slug}>
                    <Link href={programmeHref(p)} className="hover:text-white hover:underline hover:underline-offset-4">
                      {p.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-sm text-white/60">Included with every career-stage programme.</p>
              <p className="mt-6 text-sm font-bold uppercase tracking-[0.14em] text-white/50">Signature programme</p>
              <Link href={programmeHref(signatureProgramme)} className="mt-2 inline-block text-base hover:text-white hover:underline hover:underline-offset-4">
                {signatureProgramme.navLabel}
              </Link>
            </div>
            <div>
              <h2 className="font-sans text-base font-bold tracking-normal text-sun">Get in touch</h2>
              <ul className="mt-4 space-y-3 text-base">
                {contact.phone ? (
                  <li>
                    <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2.5 hover:text-white">
                      <Icon name="phone" size={18} className="text-violet" /> {contact.phone}
                    </a>
                  </li>
                ) : null}
                {contact.whatsapp ? (
                  <li>
                    <a href={whatsappHref(contact.whatsapp)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-white">
                      <Icon name="chat" size={18} className="text-violet" /> WhatsApp us
                    </a>
                  </li>
                ) : null}
                {contact.email ? (
                  <li>
                    <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-2.5 break-all hover:text-white">
                      <Icon name="mail" size={18} className="text-violet" /> {contact.email}
                    </a>
                  </li>
                ) : null}
                {contact.address ? (
                  <li className="flex gap-2.5">
                    <Icon name="pin" size={18} className="mt-1 text-violet" />
                    <span>{contact.address}</span>
                  </li>
                ) : null}
              </ul>
              <ButtonLink href="/contact" variant="accent" className="mt-6">
                Enquire now
              </ButtonLink>
              {socials.length ? (
                <ul className="mt-6 flex flex-wrap gap-4 text-base">
                  {socials.map((s) => (
                    <li key={s.label}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-white">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </nav>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-[0.95rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. All rights reserved.
          </p>
          <Link href="/privacy" className="hover:text-white hover:underline hover:underline-offset-4">
            Privacy notice
          </Link>
        </Container>
      </div>
    </footer>
  );
}
