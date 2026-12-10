"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { levels, tracks, type Track } from "@/content/academy";
import { ROUND_SIZE, bankSize, drawRound, type Mode, type Round } from "@/content/desafios";
import { say } from "@/lib/bit";
import { prefersReduced } from "@/lib/motion";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { toneVar } from "@/components/home/Sections";
import { Classroom, verdict } from "@/components/desafios/Classroom";
import { House } from "@/components/desafios/House";
import { Student } from "@/components/desafios/Student";

type Phase = "outside" | "entering" | "inside";

const MODES: { id: Mode; label: string }[] = [
  ...levels.map((l) => ({ id: l.id as Mode, label: l.label })),
  { id: "misto", label: "Do iniciante ao avançado" },
];

const LETTERS = ["A", "B", "C", "D"];
const storeKey = (slug: string, mode: Mode) => `suez-desafio:${slug}:${mode}`;

function readBest(slug: string, mode: Mode): number | null {
  try {
    const v = window.localStorage.getItem(storeKey(slug, mode));
    return v === null ? null : Number(v);
  } catch {
    return null;
  }
}

/** The challenge page: pick a room, walk into the house, answer the board. */
export function ChallengeView() {
  const [slug, setSlug] = useState(tracks[0].slug);
  const [mode, setMode] = useState<Mode>("misto");
  const [phase, setPhase] = useState<Phase>("outside");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<(number | null)[]>([]);
  const [done, setDone] = useState(false);
  const [best, setBest] = useState<Record<string, number | null>>({});
  const stage = useRef<HTMLDivElement>(null);

  const track = tracks.find((t) => t.slug === slug) ?? tracks[0];
  const tone = toneVar(track.tone);
  const busy = phase !== "outside";

  // ?formacao=<slug> preselects a room (linked from each track page).
  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get("formacao");
    if (f && tracks.some((t) => t.slug === f)) setSlug(f);
  }, []);

  useEffect(() => {
    const all: Record<string, number | null> = {};
    tracks.forEach((t) => (all[t.slug] = readBest(t.slug, mode)));
    setBest(all);
  }, [mode, done]);

  const start = () => {
    setRounds(drawRound(slug, mode));
    setIndex(0);
    setPicks(Array(ROUND_SIZE).fill(null));
    setDone(false);
  };

  const enter = () => {
    start();
    setPhase("entering");
    stage.current?.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });
  };

  const onEntered = useCallback(() => {
    setPhase("inside");
    say("Lê com calma. Podes responder com as teclas 1 a 4 🧠", "think");
  }, []);

  const onPick = useCallback(
    (n: number) => {
      setPicks((p) => {
        if (p[index] !== null) return p;
        const next = p.slice();
        next[index] = n;
        return next;
      });
    },
    [index],
  );

  const onNext = useCallback(() => {
    if (index + 1 < rounds.length) {
      setIndex(index + 1);
      return;
    }
    const score = picks.filter((p, i) => p === rounds[i].answer).length;
    try {
      const prev = readBest(slug, mode);
      if (prev === null || score > prev) window.localStorage.setItem(storeKey(slug, mode), String(score));
    } catch {
      /* private mode: no best score */
    }
    setDone(true);
    say(score >= 7 ? `${score}/${rounds.length}! Arrasaste 🎉` : `${score}/${rounds.length}. Bora treinar mais? 💪`, score >= 7 ? "party" : "think");
  }, [index, rounds, picks, slug, mode]);

  const leave = () => {
    setPhase("outside");
    setDone(false);
    setRounds([]);
  };

  const groups = levels.map((l) => ({ ...l, items: tracks.filter((t) => t.level === l.id) }));
  const wrong = done ? rounds.map((r, i) => ({ r, i, pick: picks[i] })).filter((x) => x.pick !== x.r.answer) : [];

  return (
    <PageShell>
      <PageIntro
        label="// desafios"
        title="Entra na sala e testa o que sabes."
        lead={`${tracks.length} salas, uma por formação. Escolhe a sala e o nível, entra, e responde ao que está no quadro: ${ROUND_SIZE} perguntas sorteadas de um banco de 50, por isso cada tentativa é diferente.`}
        bit="Escolhe uma sala e carrega em Entrar 🚪"
      />

      <section className="shell grid gap-8 pb-(--section) lg:grid-cols-[minmax(300px,360px)_1fr]">
        {/* room picker */}
        <aside data-reveal className="grid content-start gap-8 lg:sticky lg:top-24 lg:self-start">
          <div className="grid gap-3">
            <p className="t-label text-ink-faint">01 · nível das perguntas</p>
            <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Nível das perguntas">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={mode === m.id}
                  disabled={busy}
                  onClick={() => setMode(m.id)}
                  className={`t-mono rounded border px-3 py-2.5 text-left text-[0.8125rem] transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    m.id === "misto" ? "col-span-2" : ""
                  } ${mode === m.id ? "border-suez bg-suez text-on-suez" : "border-line-strong text-ink-soft hover:text-ink"}`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3">
            <p className="t-label text-ink-faint">02 · escolhe a sala</p>
            <div className="grid max-h-[none] gap-5 lg:max-h-[calc(100dvh-300px)] lg:overflow-y-auto lg:pr-2">
              {groups.map((g) => (
                <div key={g.id} className="grid gap-1.5">
                  <p className="t-label flex items-center gap-2 text-ink-soft">
                    <span className="h-px w-4 bg-line-strong" />
                    {g.label}
                  </p>
                  {g.items.map((t) => (
                    <RoomButton key={t.slug} track={t} active={t.slug === slug} best={best[t.slug] ?? null} disabled={busy} onSelect={() => setSlug(t.slug)} />
                  ))}
                </div>
              ))}
            </div>
            {busy ? <p className="t-label text-ink-faint">Sai da sala para mudar de formação ou de nível.</p> : null}
          </div>
        </aside>

        {/* stage */}
        <div className="grid content-start gap-6">
          <div
            ref={stage}
            className="relative isolate min-h-[560px] scroll-mt-24 overflow-hidden rounded-lg border border-line bg-ground sm:min-h-[620px]"
            style={{ "--tone": tone } as React.CSSProperties}
          >
            {phase === "inside" && rounds.length ? (
              <Classroom
                track={track}
                rounds={rounds}
                index={index}
                picks={picks}
                done={done}
                onPick={onPick}
                onNext={onNext}
                onRetry={start}
                onLeave={leave}
              />
            ) : (
              <>
                <House key={slug} track={track} entering={phase === "entering"} onEntered={onEntered} />
                <div
                  className={`absolute inset-x-0 top-0 grid gap-2 p-5 transition-opacity duration-300 sm:p-7 ${phase === "entering" ? "opacity-0" : ""}`}
                >
                  <p className="t-label" style={{ color: tone }}>
                    sala/{track.code} · {MODES.find((m) => m.id === mode)?.label.toLowerCase()}
                  </p>
                  <h2 className="t-h3 max-w-[22ch]">{track.title}</h2>
                  <p className="t-mono text-[0.75rem] text-ink-faint">
                    {ROUND_SIZE} perguntas · banco de {bankSize(track.slug)}
                    {best[track.slug] != null ? ` · o teu melhor: ${best[track.slug]}/${ROUND_SIZE}` : ""}
                  </p>
                </div>
                <div className={`absolute inset-x-0 bottom-0 flex justify-center p-6 transition-opacity duration-300 ${phase === "entering" ? "opacity-0" : ""}`}>
                  <button type="button" onClick={enter} disabled={busy} className="btn shadow-[0_10px_40px_-10px_var(--suez)]">
                    <span className="t-mono">▶</span> Entrar na sala <span className="arrow" aria-hidden="true">→</span>
                  </button>
                </div>
              </>
            )}
          </div>

          {done && wrong.length ? (
            <div className="win chalk-review">
              <div className="win-bar">
                <span className="win-dot" />
                <span className="win-dot" />
                <span className="win-dot" />
                <span className="t-label ml-2 text-ink-soft">revisao.md · {wrong.length} para rever</span>
              </div>
              <ol className="grid divide-y divide-line">
                {wrong.map(({ r, i, pick }) => (
                  <li key={i} className="grid gap-2 px-5 py-4">
                    <p className="t-label text-ink-faint">pergunta {String(i + 1).padStart(2, "0")}</p>
                    <p className="font-semibold">{r.text.replace(/`/g, "")}</p>
                    <p className="text-[0.9375rem] text-ink-soft">
                      <span className="text-rec">✗ {pick !== null ? `${LETTERS[pick]}. ${r.options[pick].replace(/`/g, "")}` : "sem resposta"}</span>
                      <br />
                      <span className="text-str">
                        ✓ {LETTERS[r.answer]}. {r.options[r.answer].replace(/`/g, "")}
                      </span>
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          {done ? (
            <p className="text-ink-soft">
              {verdict(picks.filter((p, i) => p === rounds[i]?.answer).length, rounds.length).text}{" "}
              <Link href={`/formacoes/${track.slug}`} className="link text-suez">
                Ver o programa de {track.title}
              </Link>
              .
            </p>
          ) : null}
        </div>
      </section>
    </PageShell>
  );
}

function RoomButton({ track, active, best, disabled, onSelect }: { track: Track; active: boolean; best: number | null; disabled: boolean; onSelect: () => void }) {
  const tone = toneVar(track.tone);
  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled && !active}
      aria-pressed={active}
      className={`group flex items-center gap-3 rounded-md border px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
        active ? "border-(--tone) bg-surface-2" : "border-line bg-surface hover:border-line-strong"
      }`}
      style={{ "--tone": tone } as React.CSSProperties}
    >
      <span className="relative grid h-10 w-9 shrink-0 place-items-end overflow-hidden rounded-t-[10px] border border-line-strong bg-ground" aria-hidden="true">
        <span
          className={`absolute inset-x-1 bottom-0 top-2 origin-left rounded-t-md border border-line-strong bg-[#1a2c4a] transition-transform duration-300 ${active ? "transform-[perspective(80px)_rotateY(-55deg)]" : "group-hover:transform-[perspective(80px)_rotateY(-30deg)]"}`}
        />
        <span className="t-mono relative mb-1 w-full text-center text-[0.625rem]" style={{ color: tone }}>
          {track.code}
        </span>
      </span>
      <span className="grid min-w-0 flex-1">
        <span className="truncate text-[0.9375rem] font-semibold">{track.title}</span>
        <span className="t-mono text-[0.6875rem] text-ink-faint">
          {best != null ? (
            <>
              melhor <span style={{ color: tone }}>{best}/{ROUND_SIZE}</span>
            </>
          ) : (
            "por fazer"
          )}
        </span>
      </span>
      {active ? <Student pose="idle" className="h-9 w-5 shrink-0" /> : null}
    </button>
  );
}
