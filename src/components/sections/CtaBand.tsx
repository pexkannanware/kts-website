import { contact } from "@/config/site";
import { ButtonLink, Container } from "@/components/ui/primitives";

export default function CtaBand({
  title = "Not sure which course is right for you?",
  body = "Speak with a learning counsellor. We'll understand your background and goals and recommend a suitable path — with no obligation to enrol.",
  href = "/contact",
  label = "Speak with a counsellor",
}: {
  title?: string;
  body?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="bg-paper py-16 lg:py-20">
      <Container>
        <div className="relative flex flex-col gap-8 overflow-hidden rounded-[36px] bg-[linear-gradient(120deg,#29265f_0%,#463f93_55%,#5a43c9_100%)] px-7 py-12 text-white sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:py-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-tangerine/45 blur-[80px]" aria-hidden />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-sun/25 blur-[80px]" aria-hidden />
          <div className="relative max-w-2xl">
            <h2 className="text-[clamp(1.8rem,3vw,2.4rem)] text-white">{title}</h2>
            <p className="mt-4 text-xl leading-relaxed text-white/80">{body}</p>
          </div>
          <div className="relative flex shrink-0 flex-wrap gap-4">
            <ButtonLink href={href} variant="accent">
              {label}
            </ButtonLink>
            {contact.phone ? (
              <ButtonLink href={`tel:${contact.phone.replace(/\s/g, "")}`} variant="outline-light" arrow={false}>
                Call {contact.phone}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
