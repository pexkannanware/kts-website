import Icon, { type IconName } from "@/components/ui/Icon";

type Pillar = { icon: IconName; title: string; motto: string };

/*
 * The five pillars as a classical temple in cool marble, trimmed in the brand
 * violet. Each column carries a numeral, icon, title and a short motto. Below
 * the lg breakpoint titles run down the shaft and mottos move to a list.
 */

const numerals = ["I", "II", "III", "IV", "V"];

/** Shared gradients, referenced by every column's capital and base. */
function Defs() {
  return (
    <svg width="0" height="0" aria-hidden className="absolute">
      <defs>
        <linearGradient id="kts-marble" x1="0" x2="1">
          <stop offset="0" stopColor="#d6d5e2" />
          <stop offset="0.3" stopColor="#ffffff" />
          <stop offset="0.65" stopColor="#f5f4f9" />
          <stop offset="1" stopColor="#cfcedd" />
        </linearGradient>
        <linearGradient id="kts-marble-v" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e4e3ee" />
        </linearGradient>
        <linearGradient id="kts-violet" x1="0" x2="1">
          <stop offset="0" stopColor="#5a43c9" />
          <stop offset="0.5" stopColor="#8068e8" />
          <stop offset="1" stopColor="#5a43c9" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Capital() {
  return (
    <svg viewBox="0 0 200 44" aria-hidden className="block h-auto w-full">
      {/* Abacus */}
      <rect x="0" y="0" width="200" height="8" rx="1" fill="url(#kts-marble-v)" />
      <rect x="0" y="7" width="200" height="1.5" fill="#bdbccd" />
      {/* Violet fillet */}
      <rect x="8" y="8.5" width="184" height="3" fill="url(#kts-violet)" />
      {/* Echinus with volutes */}
      <path d="M20 11.5h160c0 10-8 17-20 17H40c-12 0-20-7-20-17Z" fill="url(#kts-marble)" />
      <path d="M40 22h120" stroke="#c9c8d8" strokeWidth="1" />
      {[21, 179].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="21" r="10.5" fill="url(#kts-marble-v)" stroke="#bdbccd" strokeWidth="1" />
          <circle cx={cx} cy="21" r="6.5" fill="none" stroke="#c9c8d8" strokeWidth="1" />
          <circle cx={cx} cy="21" r="2.6" fill="#8068e8" />
        </g>
      ))}
      {/* Necking and astragal */}
      <rect x="22" y="31" width="156" height="5" fill="url(#kts-marble)" />
      <rect x="20" y="36" width="160" height="3" rx="1.5" fill="#e9e8f1" stroke="#cfcedd" strokeWidth="0.6" />
      <rect x="22" y="39" width="156" height="5" fill="url(#kts-marble)" />
    </svg>
  );
}

function Base() {
  return (
    <svg viewBox="0 0 200 34" aria-hidden className="block h-auto w-full">
      <rect x="20" y="0" width="160" height="6" rx="3" fill="url(#kts-marble)" stroke="#cfcedd" strokeWidth="0.6" />
      <path d="M24 6h152l-4 5H28Z" fill="#d9d8e5" />
      <rect x="12" y="11" width="176" height="9" rx="4.5" fill="url(#kts-marble)" stroke="#cfcedd" strokeWidth="0.6" />
      <rect x="4" y="21" width="192" height="13" fill="url(#kts-marble-v)" />
      <rect x="4" y="32" width="192" height="2" fill="#c9c8d8" />
    </svg>
  );
}

/** Carved flutes: a soft shadow and highlight in every channel. */
const flutes =
  "bg-[repeating-linear-gradient(90deg,rgb(120_115_160/0.10)_0px,rgb(255_255_255/0.85)_5px,rgb(120_115_160/0.06)_10px,rgb(120_115_160/0.14)_13px)]";
/** Rounded shading across the shaft. */
const shading =
  "bg-[linear-gradient(90deg,rgb(80_75_120/0.22)_0%,rgb(255_255_255/0)_26%,rgb(255_255_255/0)_60%,rgb(80_75_120/0.26)_100%)]";

export default function ApproachTemple({ pillars, inscription = "The KTS way" }: { pillars: Pillar[]; inscription?: string }) {
  return (
    <figure className="relative mx-auto mt-14 max-w-6xl" aria-label="The five pillars of the KTS approach">
      <Defs />

      {/* Pediment */}
      <svg viewBox="0 0 1200 140" aria-hidden className="block h-auto w-full">
        <defs>
          <linearGradient id="kts-tympanum" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#efeef6" />
            <stop offset="1" stopColor="#e2e1ec" />
          </linearGradient>
        </defs>
        <polygon points="600,4 1196,126 4,126" fill="url(#kts-marble-v)" />
        <polyline points="4,126 600,4 1196,126" fill="none" stroke="#c9c8d8" strokeWidth="2" />
        <polygon points="600,30 1110,118 90,118" fill="url(#kts-tympanum)" stroke="#d3d2e0" strokeWidth="1.5" />
        <rect x="0" y="126" width="1200" height="5" fill="url(#kts-violet)" />
        <rect x="0" y="131" width="1200" height="9" fill="url(#kts-marble-v)" />
        <text x="600" y="96" textAnchor="middle" fill="#29265f" fontSize="20" fontWeight="600" letterSpacing="8" className="font-serif uppercase">
          {inscription}
        </text>
      </svg>

      {/* Frieze with dentils */}
      <div className="mx-[2.5%] h-2 bg-[repeating-linear-gradient(90deg,#ffffff_0_12px,#cfcedd_12px_18px)] sm:h-3" />
      <div className="mx-[3.5%] h-1.5 bg-[linear-gradient(#f3f2f8,#dcdbe7)] sm:h-2" />

      {/* Colonnade */}
      <ol className="mx-[4.5%] grid grid-cols-5 gap-[1.5%]">
        {pillars.map((p, i) => (
          <li key={p.title}>
            <div className="group">
              <Capital />
              <div className="relative mx-[11%] overflow-hidden bg-[#f4f3f8]">
                <div aria-hidden className={`absolute inset-0 ${flutes}`} />
                <div aria-hidden className={`absolute inset-0 ${shading}`} />
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,rgb(128_104_232/0)_40%,rgb(128_104_232/0.14))] opacity-0 transition duration-500 group-hover:opacity-100"
                />

                <div className="relative flex h-56 flex-col items-center px-1 pt-4 text-center sm:h-60 sm:pt-5 md:h-60 lg:h-64 lg:pt-7">
                  <span className="font-serif text-xs font-semibold tracking-[0.2em] text-violet-700 sm:text-sm">{numerals[i]}</span>
                  <span className="mt-2 hidden h-9 w-9 items-center justify-center rounded-full bg-white text-indigo shadow-[0_4px_14px_-4px_rgb(41_38_95/0.35)] ring-1 ring-violet-300 transition duration-300 group-hover:bg-violet-700 group-hover:text-white lg:mt-4 lg:flex lg:h-12 lg:w-12">
                    <Icon name={p.icon} size={22} />
                  </span>
                  <span className="mt-3 h-px w-5 bg-violet-300 lg:mt-4 lg:w-8" />
                  <span aria-hidden className="mt-3 rotate-180 font-serif text-[0.8rem] font-semibold tracking-[0.12em] text-indigo [writing-mode:vertical-rl] sm:text-sm lg:hidden">
                    {p.title}
                  </span>
                  <h3 className="mt-3 hidden font-serif text-[0.9rem] font-semibold leading-tight tracking-normal text-indigo lg:block xl:text-[1.05rem]">
                    {p.title}
                  </h3>
                  <p className="mt-2 hidden px-1 text-[0.8rem] italic leading-snug text-[#4a4866] lg:block">{p.motto}</p>
                </div>
              </div>
              <Base />
            </div>
          </li>
        ))}
      </ol>

      {/* Stylobate */}
      <div className="mx-[2.5%] h-2.5 bg-[linear-gradient(#ffffff,#e9e8f1)] sm:h-3.5" />
      <div className="mx-[1.25%] h-2.5 bg-[linear-gradient(#f3f2f8,#dddce8)] sm:h-3.5" />
      <div className="h-2.5 bg-[linear-gradient(#e6e5ef,#cfcedd)] sm:h-3.5" />
      <div className="h-[3px] bg-[linear-gradient(90deg,#5a43c9,#8068e8,#5a43c9)]" />
      <div aria-hidden className="mx-auto mt-1 h-6 w-[96%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(41_38_95/0.22),transparent)] blur-sm" />

      {/* Mottos, where the columns are too narrow to carry them */}
      <ol className="mt-6 divide-y divide-line lg:hidden">
        {pillars.map((p, i) => (
          <li key={p.title} className="flex items-center gap-4 py-3.5">
            <span aria-hidden className="w-6 shrink-0 text-center font-serif text-sm font-semibold text-violet-700">{numerals[i]}</span>
            <Icon name={p.icon} size={24} className="text-indigo" />
            <div>
              <h3 className="font-serif text-lg font-semibold leading-tight text-indigo">{p.title}</h3>
              <p className="text-base text-body">{p.motto}</p>
            </div>
          </li>
        ))}
      </ol>
    </figure>
  );
}
