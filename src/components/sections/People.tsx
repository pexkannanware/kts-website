import Image from "next/image";
import { gurus, leadership } from "@/data/content";
import { people } from "@/images";
import { Container, Kicker, cx } from "@/components/ui/primitives";

const GURU_ACCENTS = ["accent-tangerine", "accent-violet", "accent-sun"];

/** Leadership (Managing Director) and the Gurus who teach at KTS. */
export default function People({ id = "people", compact = false }: { id?: string; compact?: boolean }) {
  const md = leadership[0];
  return (
    <section id={id} className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="pointer-events-none absolute -left-32 top-24 h-[360px] w-[360px] rounded-full bg-sun-100 blur-[100px]" aria-hidden />
      <Container className="relative">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Kicker>Our people</Kicker>
            <h2 className="mt-4 text-[clamp(2rem,3.8vw,3rem)] text-indigo">
              Led with purpose. <span className="text-gradient-deep">Taught by Gurus.</span>
            </h2>
          </div>
          <p className="text-xl leading-relaxed text-body lg:col-span-5">
            At KTS, the people who teach are mentors first — guiding every learner through practice, feedback and reflection.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          {/* Managing Director — cut-out portrait with a name plate */}
          <article className="relative isolate overflow-hidden rounded-[32px] bg-[radial-gradient(circle_at_50%_30%,#9b87f5_0%,#6d55e6_38%,#29265f_100%)] lg:col-span-5 lg:row-span-2">
            <div className="dot-grid pointer-events-none absolute inset-0 -z-10 opacity-60" aria-hidden />
            <div className="absolute left-1/2 top-[14%] aspect-square w-[78%] -translate-x-1/2 rounded-full border-2 border-dashed border-sun/70" aria-hidden />
            <div className="relative h-[460px] sm:h-[520px] lg:h-full lg:min-h-[580px]">
              <Image
                src={people[md.photo]}
                alt={`${md.name}, ${md.role}`}
                fill
                quality={85}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-contain object-bottom drop-shadow-[0_20px_30px_rgba(21,19,47,0.45)]"
              />
            </div>
            <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-indigo/95 px-6 py-4 text-center shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10 backdrop-blur">
              <p className="text-[1.6rem] font-extrabold leading-tight text-white">{md.name}</p>
              <p className="mt-1 font-bold uppercase tracking-[0.14em] text-sun">{md.role}</p>
            </div>
          </article>

          {/* Gurus */}
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-8 rounded-full bg-tangerine" aria-hidden />
              <h3 className="font-sans text-lg font-bold uppercase tracking-[0.14em] text-indigo">Gurus</h3>
            </div>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {gurus.map((g, i) => (
                <article key={g.name} className={cx(GURU_ACCENTS[i], "group overflow-hidden rounded-[24px] bg-white ring-1 ring-line transition-shadow hover:shadow-[0_30px_50px_-30px_rgba(41,38,95,0.5)]")}>
                  <div className="relative aspect-square overflow-hidden bg-[var(--accent-soft)]">
                    <div className="absolute -bottom-[30%] left-1/2 aspect-square w-[120%] -translate-x-1/2 rounded-full bg-[image:var(--accent-grad)] opacity-90" aria-hidden />
                    <Image
                      src={people[g.photo]}
                      alt={`${g.name}, ${g.role}`}
                      fill
                      quality={85}
                      sizes="(min-width: 1024px) 18vw, (min-width: 640px) 30vw, 100vw"
                      className="object-contain object-bottom transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <p className="text-[1.2rem] font-extrabold leading-tight text-indigo">{g.name}</p>
                    <p className="mt-2 inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-sm font-bold text-[var(--accent-ink)] ring-1 ring-[var(--accent)]/40">
                      {g.role}
                    </p>
                    <p className="mt-2 text-sm leading-snug text-body">{g.expertise}</p>
                  </div>
                </article>
              ))}
            </div>
            {!compact ? (
              <div className="mt-6 rounded-[24px] bg-violet-50 p-6 sm:p-8">
                <p className="font-serif text-[1.35rem] font-semibold text-indigo">The role of a Guru</p>
                <p className="mt-2 text-lg text-body">
                  In the Indian tradition, a guru is the guide who helps a learner move from knowing to doing. Our Gurus explain, demonstrate,
                  observe and help each learner improve — cycle after cycle, in the classroom.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
