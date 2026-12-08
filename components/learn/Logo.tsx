/**
 * "Klar" wordmark, one shape for every course: the name with three small bars underneath.
 * Klar Deutsch: the bars are the gender colours (der · die · das).
 * Other courses: neutral bars plus the language name, so the logos stay recognisably the same family.
 */
const BARS: Record<string, string[]> = {
  de: ['#2563EB', '#DC2626', '#059669'],
  en: ['#0A0A0A', '#0A0A0A', '#0A0A0A'],
  ja: ['#0A0A0A', '#0A0A0A', '#0A0A0A'],
}
const NAME: Record<string, string | null> = { de: null, en: 'English', ja: '日本語' }

export function Logo({ size = 'md', course = 'de' }: { size?: 'md' | 'lg'; course?: 'de' | 'en' | 'ja' }) {
  const big = size === 'lg'
  const name = NAME[course]
  return (
    <span className="inline-flex flex-col items-start gap-1" aria-label={name ? `Klar ${name}` : 'Klar'}>
      <span className={`${big ? 'text-[2.5rem]' : 'text-xl'} font-semibold tracking-[-0.04em] leading-none`}>
        Klar
        {name && <span className={`${big ? 'text-[1.25rem]' : 'text-[0.8rem]'} font-medium tracking-tight text-ink-muted ml-1.5`}>{name}</span>}
      </span>
      <span className={`flex ${big ? 'gap-1.5' : 'gap-1'}`} aria-hidden>
        {BARS[course].map((c, i) => (
          <span key={i} className={`${big ? 'w-5 h-1.5' : 'w-2.5 h-1'} rounded-full`} style={{ background: c, opacity: course === 'de' ? 1 : 0.25 + i * 0.3 }} />
        ))}
      </span>
    </span>
  )
}
