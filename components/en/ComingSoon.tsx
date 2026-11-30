import Link from 'next/link'

/** Honest placeholder for parts of Klar English that are planned but not built yet. */
export function ComingSoon({ label, title, items }: { label: string; title: string; items: string[] }) {
  return (
    <div className="flex flex-col gap-5">
      <header>
        <p className="de-label">{label}</p>
        <h1 className="text-[2rem] font-semibold tracking-tight leading-tight">{title}</h1>
        <p className="text-ink-muted mt-1">Sedang disiapkan. Yang akan ada di sini:</p>
      </header>
      <ul className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint">
        {items.map((x) => (
          <li key={x} className="px-4 py-3 text-sm">
            {x}
          </li>
        ))}
      </ul>
      <Link href="/en" className="text-sm font-bold text-ink-muted underline w-fit">
        Kembali ke beranda
      </Link>
    </div>
  )
}
