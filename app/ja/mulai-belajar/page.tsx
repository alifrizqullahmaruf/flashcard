'use client'
import { useState, useSyncExternalStore } from 'react'
import { Info } from 'lucide-react'
import { Logo } from '@/components/learn/Logo'
import { ChoiceList, DailyPacePicker, OnboardingFrame, StepTitle, type DailyPace } from '@/components/learn/ui'
import { getJaProfile, saveJaProfile, type JaProfile } from '@/lib/ja/profile'

const TARGETS: { id: JaProfile['target']; label: string; hint: string }[] = [
  { id: 'a22', label: 'A2.2 · skor 200+', hint: 'Syarat bahasa visa kerja SSW (Tokutei Ginou)' },
  { id: 'a21', label: 'A2.1 · skor 175–199', hint: 'Langkah antara, setara Irodori Elementary 1' },
]

const STARTS: { id: JaProfile['start']; label: string; hint: string }[] = [
  { id: 'kana', label: 'Belum bisa membaca hiragana', hint: 'Mulai dari kana: 46 hiragana, lalu katakana' },
  { id: 'a1', label: 'Sudah bisa hiragana & katakana', hint: 'Langsung ke kosakata A1 (kana tetap ada di Kartu)' },
]

/** First-run setup (same frame as the other courses): target level → starting point → daily pace. */
export default function JaOnboarding() {
  const existing = typeof window !== 'undefined' ? getJaProfile() : null
  const [step, setStep] = useState(0)
  const [target, setTarget] = useState<JaProfile['target'] | null>(existing?.target ?? null)
  const [start, setStart] = useState<JaProfile['start'] | null>(existing?.start ?? null)
  const [daily, setDaily] = useState<DailyPace>(existing?.dailyNew ?? 10)
  const [examDate, setExamDate] = useState<string>(existing?.examDate ?? '')

  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
  if (!isClient) return <div className="skeleton h-96 rounded-card-lg" />

  function done() {
    if (!target || !start) return
    saveJaProfile({ target, start, dailyNew: daily, examDate: examDate || null })
    const next = new URLSearchParams(window.location.search).get('next') ?? '/ja'
    window.location.replace(/^\/ja(\/|$)/.test(next) && !next.startsWith('/ja/mulai-belajar') ? next : '/ja')
  }

  return (
    <OnboardingFrame
      logo={<Logo course="ja" />}
      step={step}
      steps={3}
      onBack={() => setStep((s) => s - 1)}
      onNext={() => setStep((s) => s + 1)}
      nextDisabled={step === 0 ? !target : !start}
      onDone={done}
    >
      {step === 0 && (
        <section key="target" className="slide-up flex flex-col gap-4">
          <StepTitle title="Target JFT-Basic-mu" hint="JFT-Basic: tes komputer dari The Japan Foundation, jadwal fleksibel, hasil langsung keluar." />
          <ChoiceList
            items={TARGETS.map((t) => ({ id: t.id, label: t.label, hint: t.hint }))}
            value={target}
            onPick={(id) => {
              setTarget(id)
              setStep(1)
            }}
          />
          <p className="text-[13px] text-ink-muted flex gap-2">
            <Info size={15} className="shrink-0 mt-0.5" />
            Sejak Agustus 2026 satu tes JFT-Basic memberi level A1 (145–174), A2.1 (175–199), atau A2.2 (200–250). Visa SSW meminta A2.2. JLPT N4 juga diterima, tapi hanya diadakan 2× setahun.
          </p>
        </section>
      )}

      {step === 1 && (
        <section key="start" className="slide-up flex flex-col gap-4">
          <StepTitle title="Mulai dari mana?" hint="Bagian Huruf & Kosakata JFT menguji hiragana, katakana, dan kanji dasar." />
          <ChoiceList
            items={STARTS.map((s) => ({ id: s.id, label: s.label, hint: s.hint }))}
            value={start}
            onPick={(id) => {
              setStart(id)
              setStep(2)
            }}
          />
        </section>
      )}

      {step === 2 && (
        <section key="pace" className="slide-up flex flex-col gap-4">
          <StepTitle title="Berapa kata baru per hari?" hint="Ulangan kata lama dihitung terpisah." />
          <DailyPacePicker value={daily} onChange={setDaily} />
          <label className="bg-surface border border-ink-faint rounded-card-lg px-4 py-3 flex items-center gap-3">
            <span className="flex-1 text-sm">
              Tanggal tes JFT
              <span className="block text-[12px] text-ink-subtle">Opsional — dipakai untuk hitung mundur.</span>
            </span>
            <input
              type="date"
              value={examDate}
              onChange={(e) => setExamDate(e.target.value)}
              className="bg-transparent text-sm font-medium text-right"
            />
          </label>
        </section>
      )}
    </OnboardingFrame>
  )
}
