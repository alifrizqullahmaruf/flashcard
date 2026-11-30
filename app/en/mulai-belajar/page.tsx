'use client'
import { useState, useSyncExternalStore } from 'react'
import { Info, Minus, Plus } from 'lucide-react'
import { Logo } from '@/components/learn/Logo'
import { ChoiceList, DailyPacePicker, OnboardingFrame, StepTitle, type DailyPace } from '@/components/learn/ui'
import { getEnProfile, saveEnProfile } from '@/lib/en/profile'
import { EN_LEVELS, levelForBand } from '@/lib/en/levels'
import { SKILLS, SKILL_LABEL, overallBand, type Bands } from '@/lib/en/score'
import { DESTINATIONS, EUROPE_NOTE, destination, targetBands, type DestinationId } from '@/lib/en/targets'

const fmt = (b: number) => b.toFixed(1).replace('.', ',')

/** First-run setup (same frame as Klar Deutsch): destination in Europe → target band per skill → exam date & daily pace. */
export default function EnOnboarding() {
  const existing = typeof window !== 'undefined' ? getEnProfile() : null
  const [step, setStep] = useState(0)
  const [dest, setDest] = useState<DestinationId | null>(existing?.destination ?? null)
  const [target, setTarget] = useState<Bands | null>(existing?.target ?? null)
  const [examDate, setExamDate] = useState(existing?.examDate ?? '')
  const [daily, setDaily] = useState<DailyPace>(existing?.dailyNew ?? 10)

  const isClient = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )
  if (!isClient) return <div className="skeleton h-96 rounded-card-lg" />

  function pick(id: DestinationId) {
    setDest(id)
    setTarget(targetBands(destination(id)))
    setStep(1)
  }

  function bump(skill: keyof Bands, delta: number) {
    setTarget((t) => (t ? { ...t, [skill]: Math.min(9, Math.max(4, t[skill] + delta)) } : t))
  }

  function done() {
    if (!dest || !target) return
    saveEnProfile({ destination: dest, target, testType: dest === 'nurse' ? 'academic' : 'gt', examDate: examDate || null, dailyNew: daily })
    const next = new URLSearchParams(window.location.search).get('next') ?? '/en'
    window.location.replace(/^\/en(\/|$)/.test(next) && !next.startsWith('/en/mulai-belajar') ? next : '/en')
  }

  const d = dest ? destination(dest) : null
  const editable = dest === 'lainnya' || dest === 'eu-employer'
  const level = target ? EN_LEVELS.find((l) => l.id === levelForBand(overallBand(target))) : null

  return (
    <OnboardingFrame
      logo={<Logo course="en" />}
      step={step}
      steps={3}
      onBack={() => setStep((s) => s - 1)}
      onNext={() => setStep((s) => s + 1)}
      nextDisabled={step === 0 ? !dest : !target}
      onDone={done}
    >
      {step === 0 && (
        <section key="dest" className="slide-up flex flex-col gap-4">
          <StepTitle title="Mau kerja di mana di Eropa?" hint="Target band diambil dari syarat resmi tujuanmu." />
          <ChoiceList items={DESTINATIONS.map((x) => ({ id: x.id, label: x.label, hint: x.detail }))} value={dest} onPick={pick} />
          <p className="text-[13px] text-ink-muted flex gap-2">
            <Info size={15} className="shrink-0 mt-0.5" />
            {EUROPE_NOTE}
          </p>
        </section>
      )}

      {step === 1 && d && target && (
        <section key="target" className="slide-up flex flex-col gap-4">
          <StepTitle title="Target band-mu" hint={`${d.label} · ${d.detail}`} />
          <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint">
            {SKILLS.map((s) => (
              <div key={s} className="flex items-center gap-3 px-4 py-3">
                <span className="flex-1 font-medium">{SKILL_LABEL[s]}</span>
                {editable && (
                  <button aria-label={`Kurangi ${SKILL_LABEL[s]}`} onClick={() => bump(s, -0.5)} className="w-8 h-8 rounded-pill border border-ink-faint flex items-center justify-center">
                    <Minus size={15} />
                  </button>
                )}
                <span className="text-xl font-semibold tabular-nums w-10 text-center">{fmt(target[s])}</span>
                {editable && (
                  <button aria-label={`Tambah ${SKILL_LABEL[s]}`} onClick={() => bump(s, 0.5)} className="w-8 h-8 rounded-pill border border-ink-faint flex items-center justify-center">
                    <Plus size={15} />
                  </button>
                )}
              </div>
            ))}
          </div>
          {level && (
            <p className="text-sm text-ink-muted">
              Setara level <b>{level.label}</b> (band {level.bands}).
            </p>
          )}
          {d.note && <p className="text-sm text-ink-muted">{d.note}</p>}
          {d.source && (
            <a href={d.source} target="_blank" rel="noreferrer" className="text-xs font-bold text-ink-subtle underline w-fit">
              Sumber resmi syarat ini
            </a>
          )}
        </section>
      )}

      {step === 2 && (
        <section key="pace" className="slide-up flex flex-col gap-4">
          <StepTitle title="Kapan tesnya?" hint="Boleh dikosongkan kalau belum daftar." />
          <input
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="h-12 px-4 rounded-btn bg-surface border border-ink-faint text-base"
            aria-label="Tanggal tes"
          />
          <StepTitle title="Berapa kata baru per hari?" hint="Ulangan kata lama dihitung terpisah." />
          <DailyPacePicker value={daily} onChange={setDaily} />
        </section>
      )}
    </OnboardingFrame>
  )
}
