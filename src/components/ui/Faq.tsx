export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white">
      {items.map((item) => (
        <details key={item.q} className="group [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 text-[1.2rem] font-semibold text-indigo hover:bg-violet-50 sm:px-8">
            {item.q}
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-indigo" aria-hidden>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M8 3v10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="group-open:hidden" />
              </svg>
            </span>
          </summary>
          <p className="max-w-3xl px-6 pb-6 text-body sm:px-8">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
