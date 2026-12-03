import { Suspense } from "react";
import { contact, whatsappHref } from "@/config/site";
import { enrolmentSteps } from "@/data/content";
import EnquiryForm from "@/components/forms/EnquiryForm";
import Icon, { type IconName } from "@/components/ui/Icon";
import { Container, Kicker } from "@/components/ui/primitives";

export default function EnquirySection({
  title = "Start a conversation about your next step.",
  intro = "Tell us a little about yourself. A learning counsellor will call you, answer your questions and share the current schedule and fees.",
  defaultProgramme,
  defaultProfile,
  steps = enrolmentSteps,
}: {
  title?: string;
  intro?: string;
  steps?: { title: string; body: string }[];
  defaultProgramme?: string;
  defaultProfile?: string;
}) {
  const channels = [
    contact.phone && { icon: "phone", label: "Call us", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    contact.whatsapp && { icon: "chat", label: "WhatsApp", value: "Send us a message", href: whatsappHref(contact.whatsapp) },
    contact.email && { icon: "mail", label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  ].filter(Boolean) as { icon: IconName; label: string; value: string; href: string }[];

  return (
    <section className="bg-violet-50 py-20 lg:py-28" id="enquire">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Kicker>Contact &amp; enrolment</Kicker>
          <h2 className="mt-4 text-[clamp(2rem,3.6vw,2.8rem)] text-indigo">{title}</h2>
          <p className="mt-5 text-xl leading-relaxed text-body">{intro}</p>

          <h3 className="mt-10 font-sans text-lg font-semibold tracking-normal text-indigo">What happens next</h3>
          <ol className="mt-5 space-y-6">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo font-semibold text-white">{i + 1}</span>
                <div>
                  <p className="font-semibold text-indigo">{s.title}</p>
                  <p className="mt-1 text-body">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          {channels.length || contact.address ? (
            <div className="mt-10 space-y-4 border-t border-line pt-8">
              <h3 className="font-sans text-lg font-semibold tracking-normal text-indigo">Prefer to talk now?</h3>
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.label === "WhatsApp" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl bg-white p-4 transition-colors hover:bg-violet-100"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-violet-100 text-indigo">
                    <Icon name={c.icon} size={22} />
                  </span>
                  <span>
                    <span className="block text-[0.95rem] text-muted">{c.label}</span>
                    <span className="block break-all font-semibold text-indigo">{c.value}</span>
                  </span>
                </a>
              ))}
              {contact.address ? (
                <div className="flex items-start gap-4 rounded-xl bg-white p-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-violet-100 text-indigo">
                    <Icon name="pin" size={22} />
                  </span>
                  <span>
                    <span className="block text-[0.95rem] text-muted">Visit us</span>
                    <span className="block font-semibold text-indigo">{contact.address}</span>
                    {contact.mapUrl ? (
                      <a href={contact.mapUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-violet-700 underline underline-offset-4">
                        Get directions
                      </a>
                    ) : null}
                  </span>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(41,38,95,0.4)] sm:p-10">
            <h3 className="text-[1.75rem] text-indigo">Enquiry form</h3>
            <p className="mt-2 text-body">Fields marked optional can be left blank.</p>
            <div className="mt-8">
              <Suspense fallback={<div className="min-h-[720px]" aria-hidden />}>
                <EnquiryForm defaultProgramme={defaultProgramme} defaultProfile={defaultProfile} />
              </Suspense>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
