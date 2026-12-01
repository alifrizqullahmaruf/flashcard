"use client";
/**
 * Full Listening test, like the computer-delivered IELTS: the four recordings play once, back to
 * back, with no pausing; answers can be typed while listening and in any part; after Part 4 there
 * are 2 minutes to check, then the test is marked (raw /40 → estimated band).
 */
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, ArrowLeft, Clock, Headphones } from "lucide-react";
import { bumpStreak } from "@/lib/en/progress";
import { getEnProfile } from "@/lib/en/profile";
import { getListening, partAudioId } from "@/lib/en/tes/listening";
import {
  bandFor,
  byType,
  markPart,
  rawScore,
  type Answers,
  type QResult,
} from "@/lib/en/tes/listening/score";
import { recordListeningSim } from "@/lib/en/tes/store";
import { PartQuestions, Transcript } from "./ListeningQuestions";
import { getClip, mmss, PlayerBar, usePlayer } from "./ListeningPlayer";
import { answerLine, lineAt } from "./ListeningPractice";

const CHECK_SECONDS = 120;
const fmt = (b: number) => b.toFixed(1).replace(".", ",");

type Phase =
  | { kind: "intro" }
  | { kind: "listening"; part: number }
  | { kind: "check"; until: number }
  | { kind: "result"; results: QResult[] };

function useNow(active: boolean) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [active]);
  return now;
}

export default function ListeningTest({ set }: { set: string }) {
  const test = getListening(set)!;
  const clips = test.parts.map((p) => getClip(partAudioId(set, p.n)));
  const [phase, setPhase] = useState<Phase>({ kind: "intro" });
  const [view, setView] = useState(0); // part shown on screen
  const [answers, setAnswers] = useState<Answers>({});
  const [confirmEnd, setConfirmEnd] = useState(false);

  // a recording ended → next part starts by itself; after Part 4 the checking time begins
  const onEnded = useRef<() => void>(() => {});
  const player = usePlayer(() => onEnded.current());
  useEffect(() => {
    onEnded.current = () => {
      if (phase.kind !== "listening") return;
      const next = phase.part + 1;
      if (next < 4 && clips[next]) {
        setPhase({ kind: "listening", part: next });
        setView(next);
        player.play(clips[next]!.src, 0);
      } else
        setPhase({ kind: "check", until: Date.now() + CHECK_SECONDS * 1000 });
    };
  });

  const now = useNow(phase.kind === "check");
  const left =
    phase.kind === "check"
      ? Math.max(0, Math.ceil((phase.until - now) / 1000))
      : 0;

  function finish() {
    player.pause();
    const results = test.parts.flatMap((p) => markPart(p, answers));
    const byPart = test.parts.map((p) =>
      rawScore(results.filter((r) => r.n > (p.n - 1) * 10 && r.n <= p.n * 10)),
    );
    const raw = rawScore(results);
    recordListeningSim(set, raw, bandFor(raw), byPart);
    bumpStreak();
    setPhase({ kind: "result", results });
    setView(0);
    window.scrollTo({ top: 0 });
  }

  // checking time over → mark the test
  const finishRef = useRef(finish);
  useEffect(() => {
    finishRef.current = finish;
  });
  useEffect(() => {
    if (phase.kind !== "check") return;
    const id = setTimeout(
      () => finishRef.current(),
      Math.max(0, phase.until - Date.now()),
    );
    return () => clearTimeout(id);
  }, [phase]);

  // leaving mid-test loses the answers: ask first
  useEffect(() => {
    if (phase.kind !== "listening" && phase.kind !== "check") return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [phase.kind]);

  if (phase.kind === "intro") {
    const missing = clips.some((c) => !c);
    const minutes = Math.round(
      clips.reduce((s, c) => s + (c?.dur ?? 0), 0) / 60,
    );
    return (
      <div className="flex flex-col gap-4">
        <Link
          href="/en/tes/listening"
          className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit"
        >
          <ArrowLeft size={16} strokeWidth={2.6} />
          Listening
        </Link>
        <div>
          <p className="de-label">Listening · {test.title}</p>
          <h1 className="font-display font-extrabold text-2xl leading-tight">
            Simulasi tes lengkap
          </h1>
        </div>
        <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-2 text-[15px]">
          <p className="flex items-center gap-2 font-semibold">
            <Headphones size={18} />4 part · 40 soal · ±{minutes + 2} menit
          </p>
          <ul className="list-disc pl-5 flex flex-col gap-1 text-ink-muted text-sm">
            <li>
              Setiap rekaman diputar <b>sekali</b> dan tidak bisa dijeda,
              seperti tes komputer.
            </li>
            <li>
              Part berikutnya mulai otomatis. Kamu boleh mengetik jawaban kapan
              saja, juga di part sebelumnya.
            </li>
            <li>
              Setelah Part 4 ada <b>2 menit</b> untuk memeriksa jawaban.
            </li>
            <li>
              Ejaan harus benar. Huruf besar/kecil tidak penting; ejaan UK dan
              US sama-sama diterima.
            </li>
            <li>
              Pakai headphone di tempat yang tenang. Jangan tutup halaman ini
              sampai selesai.
            </li>
          </ul>
        </div>
        {missing && (
          <p className="text-sm text-coral-deep">
            Audio set ini belum tersedia.
          </p>
        )}
        <button
          type="button"
          disabled={missing}
          onClick={() => {
            setPhase({ kind: "listening", part: 0 });
            setView(0);
            player.play(clips[0]!.src, 0);
          }}
          className="h-12 rounded-btn bg-ink text-white font-extrabold btn-press disabled:opacity-40"
        >
          Mulai tes
        </button>
      </div>
    );
  }

  if (phase.kind === "result")
    return (
      <Result
        set={set}
        results={phase.results}
        answers={answers}
        onRestart={() => {
          setAnswers({});
          setConfirmEnd(false);
          setPhase({ kind: "intro" });
          window.scrollTo({ top: 0 });
        }}
      />
    );

  const playing = phase.kind === "listening" ? phase.part : null;
  return (
    <div className="flex flex-col gap-4">
      <div className="sticky top-2 z-10 flex flex-col gap-2">
        {phase.kind === "listening" ? (
          <PlayerBar
            player={player}
            clip={clips[phase.part]}
            locked
            label={`Sedang diputar: Part ${phase.part + 1}`}
          />
        ) : (
          <div className="bg-ink text-white rounded-card-lg p-3 flex items-center gap-3">
            <Clock size={20} />
            <p className="flex-1 font-semibold">Waktu memeriksa jawaban</p>
            <span className="text-xl font-semibold tabular-nums">
              {mmss(left)}
            </span>
          </div>
        )}
        <div className="flex gap-1.5 bg-bg rounded-pill">
          {test.parts.map((p, i) => (
            <button
              key={p.n}
              type="button"
              onClick={() => setView(i)}
              className={`flex-1 h-9 rounded-pill text-[13px] font-extrabold transition ${view === i ? "bg-ink text-white" : "bg-bg-soft text-ink-muted"}`}
            >
              Part {p.n}
              {playing === i && " ♪"}
            </button>
          ))}
        </div>
      </div>

      <PartQuestions
        part={test.parts[view]}
        answers={answers}
        onAnswer={(q, v) => setAnswers((a) => ({ ...a, [q]: v }))}
        review={null}
      />

      {confirmEnd ? (
        <div className="bg-coral-soft rounded-card-lg p-4 flex flex-col gap-3">
          <p className="text-sm flex gap-2">
            <AlertTriangle size={18} className="shrink-0 text-coral-deep" />
            Selesaikan tes sekarang?{" "}
            {phase.kind === "listening" &&
              "Rekaman yang belum diputar tidak akan dinilai sebagai jawaban."}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setConfirmEnd(false)}
              className="flex-1 h-11 rounded-btn bg-surface border border-ink-faint font-medium"
            >
              Lanjutkan tes
            </button>
            <button
              type="button"
              onClick={finish}
              className="flex-1 h-11 rounded-btn bg-ink text-white font-extrabold"
            >
              Selesai
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() =>
            phase.kind === "check" ? finish() : setConfirmEnd(true)
          }
          className="h-12 rounded-btn bg-surface border border-ink-faint font-medium btn-press"
        >
          {phase.kind === "check" ? "Kumpulkan jawaban" : "Akhiri tes"}
        </button>
      )}
    </div>
  );
}

function Result({
  set,
  results,
  answers,
  onRestart,
}: {
  set: string;
  results: QResult[];
  answers: Answers;
  onRestart: () => void;
}) {
  const test = getListening(set)!;
  const raw = rawScore(results);
  const band = bandFor(raw);
  const target = useMemo(() => getEnProfile()?.target.listening ?? null, []);
  const [view, setView] = useState(0);
  const part = test.parts[view];
  const clip = getClip(partAudioId(set, part.n));
  const player = usePlayer();
  const review = Object.fromEntries(
    results
      .filter((r) => r.n > view * 10 && r.n <= view * 10 + 10)
      .map((r) => [r.n, r]),
  );
  const playFromLine = (i: number) =>
    clip && player.play(clip.src, Math.max(0, (clip.marks[i] ?? 0) - 0.3));
  const types = byType(results).sort(
    (a, b) => a.correct / a.total - b.correct / b.total,
  );

  return (
    <div className="flex flex-col gap-4">
      <Link
        href="/en/tes/listening"
        className="text-sm font-extrabold text-ink-muted flex items-center gap-1 w-fit"
      >
        <ArrowLeft size={16} strokeWidth={2.6} />
        Listening
      </Link>
      <div className="rounded-card-lg bg-ink text-white p-5 flex flex-col gap-1">
        <p className="text-sm opacity-80">Hasil Listening · {test.title}</p>
        <p className="text-4xl font-semibold tabular-nums">
          {raw}
          <span className="text-xl opacity-70">/40</span>
        </p>
        <p className="text-lg">
          Perkiraan band <b>{fmt(band)}</b>
          {target != null && (
            <span className="opacity-80">
              {" "}
              · target {fmt(target)}{" "}
              {band >= target ? "✓ tercapai" : `(kurang ${fmt(target - band)})`}
            </span>
          )}
        </p>
        <p className="text-[11px] opacity-70 mt-1">
          Perkiraan dari tabel skor rata-rata; bukan nilai resmi IELTS.
        </p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {test.parts.map((p, i) => {
          const c = rawScore(
            results.filter((r) => r.n > i * 10 && r.n <= i * 10 + 10),
          );
          return (
            <div
              key={p.n}
              className="bg-surface border border-ink-faint rounded-card p-2 text-center"
            >
              <p className="text-[11px] text-ink-muted">Part {p.n}</p>
              <p className="font-semibold tabular-nums">{c}/10</p>
            </div>
          );
        })}
      </div>

      <div className="bg-surface border border-ink-faint rounded-card-lg p-4 flex flex-col gap-2">
        <p className="de-label">Per jenis soal (terlemah di atas)</p>
        {types.map((t) => (
          <div key={t.kind} className="flex items-center gap-3 text-sm">
            <span className="flex-1">{t.label}</span>
            <div className="w-24 h-2 rounded-full bg-bg-soft overflow-hidden">
              <div
                className="h-full bg-ink"
                style={{ width: `${(t.correct / t.total) * 100}%` }}
              />
            </div>
            <span className="w-10 text-right tabular-nums font-semibold">
              {t.correct}/{t.total}
            </span>
          </div>
        ))}
      </div>

      <p className="de-label mt-2">Pembahasan</p>
      <div className="sticky top-2 z-10 flex flex-col gap-2">
        <div className="flex gap-1.5">
          {test.parts.map((p, i) => (
            <button
              key={p.n}
              type="button"
              onClick={() => {
                player.pause();
                setView(i);
              }}
              className={`flex-1 h-9 rounded-pill text-[13px] font-extrabold ${view === i ? "bg-ink text-white" : "bg-bg-soft text-ink-muted"}`}
            >
              Part {p.n}
            </button>
          ))}
        </div>
        <PlayerBar
          player={player}
          clip={clip}
          label={`Part ${part.n} · bisa dijeda dan diulang`}
        />
      </div>
      <PartQuestions
        part={part}
        answers={answers}
        onAnswer={() => {}}
        review={review}
        onListen={clip ? (q) => playFromLine(answerLine(part, q)) : undefined}
      />
      <Transcript
        part={part}
        active={clip ? lineAt(clip.marks, player.time) : undefined}
        onPlayLine={clip ? playFromLine : undefined}
      />
      <button
        type="button"
        onClick={onRestart}
        className="h-12 rounded-btn bg-surface border border-ink-faint font-medium btn-press"
      >
        Ulangi tes ini
      </button>
    </div>
  );
}
