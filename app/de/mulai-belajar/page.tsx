'use client'
import { useState, useSyncExternalStore } from 'react'
import { Briefcase, GraduationCap, Heart, Plane } from 'lucide-react'
import { LEVELS, type LevelId } from '@/lib/de/content'
import { getProfile, saveProfile, type Goal } from '@/lib/de/progress'
import { Logo } from '@/components/de/Logo'
import { ChoiceList, DailyPacePicker, OnboardingFrame, StepTitle, type DailyPace } from '@/components/learn/ui'

const GOALS: { id: Goal; label: string; hint: string; level: LevelId; Icon: typeof Heart }[] = [
  { id: 'keluarga', label: 'Ikut pasangan / keluarga', hint: 'Visa reuni keluarga biasanya butuh A1', level: 'a1', Icon: Heart },
  { id: 'kerja', label: 'Kerja / Ausbildung', hint: 'Umumnya B1, beberapa profesi B2', level: 'b1', Icon: Briefcase },
  { id: 'kuliah', label: 'Kuliah di Jerman', hint: 'Umumnya B2–C1', level: 'c1', Icon: GraduationCap },
  { id: 'hobi', label: 'Hobi / jalan-jalan', hint: 'A1–A2 sudah sangat membantu', level: 'a2', Icon: Plane },
]

/** First-run setup: goal → target exam level → daily new words. Saved to the account (synced). */
export default function MulaiBelajarPage() {
  const existing = typeof window !== 'undefined' ? getProfile() : null
  const [step, setStep] = useState(0)
  const [goal, setGoal] = useState<Goal | null>(existing?.goal ?? null)
  const [level, setLevel] = useState<LevelId | null>(existing?.targetLevel ?? null)
  const [daily, setDaily] = useState<DailyPace>(existing?.dailyNew ?? 10)

  function pickGoal(id: Goal) {
    const g = GOALS.find((x) => x.id === id)!
    setGoal(g.id)
    if (!level) setLevel(g.level)
    setStep(1)
  }

  function done() {
    if (!goal || !level) return
    saveProfile({ goal, targetLevel: level, dailyNew: daily })
    const next = new URLSearchParams(window.location.search).get('next') ?? '/de'
    window.location.replace(/^\/de(\/|$)/.test(next) && !next.startsWith('/de/mulai-belajar') ? next : '/de')
  }

  const suggested = GOALS.find((g) => g.id === goal)?.level
  // render only in the browser (the saved profile lives in localStorage)
  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
  if (!isClient) return <div className="skeleton h-96 rounded-card-lg" />

  return (
    <OnboardingFrame
      logo={<Logo />}
      step={step}
      steps={3}
      onBack={() => setStep((s) => s - 1)}
      onNext={() => setStep((s) => s + 1)}
      nextDisabled={(step === 0 && !goal) || (step === 1 && !level)}
      onDone={done}
    >
      {step === 0 && (
        <section key="goal" className="slide-up flex flex-col gap-4">
          <StepTitle title="Untuk apa kamu belajar bahasa Jerman?" hint="Kami sesuaikan target level ujianmu." />
          <ChoiceList
            items={GOALS.map((g) => ({ id: g.id, label: g.label, hint: g.hint, lead: <g.Icon size={18} className="text-ink shrink-0" /> }))}
            value={goal}
            onPick={pickGoal}
          />
        </section>
      )}

      {step === 1 && (
        <section key="level" className="slide-up flex flex-col gap-4">
          <StepTitle title="Target ujian Goethe-mu?" hint="Semua orang mulai dari A1. Targetmu menentukan sampai mana perjalananmu." />
          <div className="grid grid-cols-3 gap-2">
            {LEVELS.map((lv) => {
              const active = level === lv.id
              return (
                <button
                  key={lv.id}
                  onClick={() => setLevel(lv.id)}
                  className={`h-16 rounded-card border flex flex-col items-center justify-center transition-colors ${
                    active ? 'bg-ink text-white border-ink' : 'bg-surface border-ink-faint'
                  }`}
                >
                  <span className="text-xl font-semibold tracking-tight">{lv.label}</span>
                  {suggested === lv.id && <span className={`text-[10px] uppercase tracking-[0.08em] ${active ? 'text-white/70' : 'text-ink-subtle'}`}>saran</span>}
                </button>
              )
            })}
          </div>
          {level && <p className="text-sm text-ink-muted">{LEVELS.find((l) => l.id === level)?.exam}</p>}
        </section>
      )}

      {step === 2 && (
        <section key="daily" className="slide-up flex flex-col gap-4">
          <StepTitle title="Berapa kata baru per hari?" hint="Ulangan kata lama dihitung terpisah. Bisa diubah kapan saja di Akun." />
          <DailyPacePicker value={daily} onChange={setDaily} />
        </section>
      )}
    </OnboardingFrame>
  )
}
