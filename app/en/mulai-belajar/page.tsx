'use client'
import { useState, useSyncExternalStore } from 'react'
import { ArrowLeft, ArrowRight, Check, Info, Minus, Plus } from 'lucide-react'
import { EnLogo } from '@/components/en/EnLogo'
import { getEnProfile, saveEnProfile } from '@/lib/en/profile'
import { SKILLS, SKILL_LABEL, type Bands } from '@/lib/en/score'
import { DESTINATIONS, EUROPE_NOTE, destination, targetBands, type DestinationId } from '@/lib/en/targets'

const DAILY: { n: 5 | 10 | 20; label: string; hint: string }[] = [
  { n: 5, label: 'Santai', hint: '5 kata baru/hari · ±5 menit' },
  { n: 10, label: 'Normal', hint: '10 kata baru/hari · ±10 menit' },
  { n: 20, label: 'Intensif', hint: '20 kata baru/hari · ±20 menit' },
]

const fmt = (b: number) => b.toFixed(1).replace('.', ',')

/** First-run setup: work destination → target band per skill → exam date & daily pace. Synced as `en:profile`. */
export default function EnOnboarding() {
  const existing = typeof window !== 'undefined' ? getEnProfile() : null
  const [step, setStep] = useState(0)
  const [dest, setDest] = useState<DestinationId | null>(existing?.destination ?? null)
  const [target, setTarget] = useState<Bands | null>(existing?.target ?? null)
  const [examDate, setExamDate] = useState(existing?.examDate ?? '')
  const [daily, setDaily] = useState<5 | 10 | 20>(existing?.dailyNew ?? 10)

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

  function bump(skill: keyof Bands, d: number) {
    setTarget((t) => (t ? { ...t, [skill]: Math.min(9, Math.max(4, t[skill] + d)) } : t))
  }

  function done() {
    if (!dest || !target) return
    saveEnProfile({ destination: dest, target, testType: dest === 'nurse' ? 'academic' : 'gt', examDate: examDate || null, dailyNew: daily })
    const next = new URLSearchParams(window.location.search).get('next') ?? '/en'
    window.location.replace(/^\/en(\/|$)/.test(next) && !next.startsWith('/en/mulai-belajar') ? next : '/en')
  }

  const d = dest ? destination(dest) : null
  const editable = dest === 'lainnya' || dest === 'eu-employer'

  return (
    <div className="flex flex-col gap-6 min-h-[calc(100dvh-5rem)]">
      <header className="flex items-center justify-between">
        <EnLogo />
        <span className="de-label">Langkah {step + 1} dari 3</span>
      </header>
      <div className="h-1 rounded-pill bg-bg-soft overflow-hidden">
        <div className="h-full bg-ink transition-all duration-300" style={{ width: `${((step + 1) / 3) * 100}%` }} />
      </div>

      {step === 0 && (
        <section key="dest" className="slide-up flex flex-col gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight leading-tight">Mau kerja di mana di Eropa?</h1>
            <p className="text-ink-muted text-sm mt-1">Fokus Eropa. Target band diambil dari syarat resmi tujuanmu.</p>
          </div>
          <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
            {DESTINATIONS.map((x) => (
              <button key={x.id} onClick={() => pick(x.id)} className="w-full flex items-center gap-3 px-4 py-3.5 text-left active:bg-bg-soft transition-colors">
                <span className="flex-1">
                  <span className="block font-medium">{x.label}</span>
                  <span className="block text-[13px] text-ink-subtle">{x.detail}</span>
                </span>
                {dest === x.id && <Check size={18} className="text-ink" />}
              </button>
            ))}
          </div>
          <p className="text-[13px] text-ink-muted flex gap-2">
            <Info size={15} className="shrink-0 mt-0.5" />
            {EUROPE_NOTE}
          </p>
        </section>
      )}

      {step === 1 && d && target && (
        <section key="target" className="slide-up flex flex-col gap-4">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight leading-tight">Target band-mu</h1>
            <p className="text-ink-muted text-sm mt-1">
              {d.label} · {d.detail}
            </p>
          </div>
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
          {d.overall != null && <p className="text-sm text-ink-muted">Syaratnya band keseluruhan {fmt(d.overall)}; kami pakai {fmt(d.overall)} untuk tiap skill sebagai patokan.</p>}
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
          <div>
            <h1 className="text-2xl font-semibold tracking-tight leading-tight">Kapan tesnya?</h1>
            <p className="text-ink-muted text-sm mt-1">Boleh dikosongkan kalau belum daftar.</p>
          </div>
          <input
            type="date"
            value={examDate}
            onChange={(e) => setExamDate(e.target.value)}
            className="h-12 px-4 rounded-btn bg-surface border border-ink-faint text-base"
            aria-label="Tanggal tes"
          />
          <p className="font-medium mt-2">Kata baru per hari</p>
          <div className="bg-surface border border-ink-faint rounded-card-lg divide-y divide-ink-faint overflow-hidden">
            {DAILY.map((x) => (
              <button key={x.n} onClick={() => setDaily(x.n)} className="w-full flex items-center gap-3 px-4 py-3.5 text-left active:bg-bg-soft transition-colors">
                <span className="text-xl font-semibold tracking-tight w-8 tabular-nums">{x.n}</span>
                <span className="flex-1">
                  <span className="block font-medium">{x.label}</span>
                  <span className="block text-[13px] text-ink-subtle">{x.hint}</span>
                </span>
                {daily === x.n && <Check size={18} className="text-ink" />}
              </button>
            ))}
          </div>
        </section>
      )}

      <div className="mt-auto flex gap-2">
        {step > 0 && (
          <button onClick={() => setStep((s) => s - 1)} className="h-12 px-4 rounded-btn bg-surface border border-ink-faint font-medium btn-press flex items-center gap-1.5">
            <ArrowLeft size={17} />
            Kembali
          </button>
        )}
        {step < 2 ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            disabled={step === 0 ? !dest : !target}
            className="flex-1 h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-1.5 disabled:opacity-40"
          >
            Lanjut <ArrowRight size={17} />
          </button>
        ) : (
          <button onClick={done} className="flex-1 h-12 rounded-btn bg-ink text-white font-medium btn-press flex items-center justify-center gap-1.5">
            Mulai belajar <ArrowRight size={17} />
          </button>
        )}
      </div>
    </div>
  )
}
