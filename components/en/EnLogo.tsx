/** "Klar English" wordmark: the Klar name with an EN tag (no IELTS branding — see the plan, decision K2). */
export function EnLogo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const big = size === 'lg'
  return (
    <span className="inline-flex items-baseline gap-2" aria-label="Klar English">
      <span className={`${big ? 'text-[2.5rem]' : 'text-xl'} font-semibold tracking-[-0.04em] leading-none`}>Klar</span>
      <span className={`${big ? 'text-sm px-2 py-1' : 'text-[11px] px-1.5 py-0.5'} font-semibold tracking-[0.08em] rounded-[6px] bg-ink text-white leading-none`}>
        ENGLISH
      </span>
    </span>
  )
}
