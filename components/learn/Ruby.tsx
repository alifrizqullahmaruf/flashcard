import { parseRuby } from '@/lib/ja/text'

/** Japanese text with furigana: 日本[にほん] → <ruby>日本<rt>にほん</rt></ruby>. `maskCloze` blanks {{…}}. */
export function Ruby({ text, maskCloze = false, className = '' }: { text: string; maskCloze?: boolean; className?: string }) {
  return (
    <span lang="ja" className={className}>
      {parseRuby(text, maskCloze).map((s, i) =>
        s.ruby ? (
          <ruby key={i} className={s.cloze ? 'underline decoration-2 underline-offset-4' : undefined}>
            {s.text}
            <rt className="text-[0.45em] font-normal text-ink-muted">{s.ruby}</rt>
          </ruby>
        ) : (
          <span key={i} className={s.cloze ? 'underline decoration-2 underline-offset-4' : undefined}>
            {s.text}
          </span>
        ),
      )}
    </span>
  )
}
