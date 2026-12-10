"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { levels, type Track } from "@/content/academy";
import type { Round } from "@/content/desafios";
import { toneVar } from "@/components/home/Sections";
import { Student, type Pose } from "./Student";

const LETTERS = ["A", "B", "C", "D"];
const levelLabel = (id: string) => levels.find((l) => l.id === id)?.label ?? id;

/** Renders `code` spans inside question and answer text. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, i) =>
        part.startsWith("`") && part.endsWith("`") && part.length > 1 ? (
          <code key={i} className="t-mono rounded bg-black/25 px-1.5 py-0.5 text-[0.88em] text-[#ffe9a8]">
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

export function verdict(score: number, total: number) {
  const r = total ? score / total : 0;
  if (r >= 0.9) return { title: "Dominas a matéria.", text: "Estás pronto para o nível seguinte, ou para ajudar os colegas da squad.", mood: "cheer" as Pose };
  if (r >= 0.7) return { title: "Muito bem.", text: "Tens uma base sólida. Uma formação ajuda-te a fechar as lacunas e a ir mais longe.", mood: "cheer" as Pose };
  if (r >= 0.4) return { title: "Bom começo.", text: "Já sabes bastante, mas há temas por consolidar. Esta formação foi feita para isso.", mood: "think" as Pose };
  return { title: "Ainda há caminho.", text: "Tudo bem: é para isso que existimos. Começa pela formação e volta ao desafio daqui a umas semanas.", mood: "oops" as Pose };
}

type Props = {
  track: Track;
  rounds: Round[];
  index: number;
  picks: (number | null)[];
  done: boolean;
  onPick: (option: number) => void;
  onNext: () => void;
  onRetry: () => void;
  onLeave: () => void;
};

/**
 * Inside the house: the student stands in front of the chalkboard, which shows
 * the question and four closed answers, then the result.
 */
export function Classroom({ track, rounds, index, picks, done, onPick, onNext, onRetry, onLeave }: Props) {
  const tone = toneVar(track.tone);
  const q = rounds[index];
  const pick = picks[index];
  const answered = pick !== null && pick !== undefined;
  const right = answered && pick === q.answer;
  const score = picks.filter((p, i) => p !== null && p === rounds[i]?.answer).length;
  const heading = useRef<HTMLHeadingElement>(null);
  const v = verdict(score, rounds.length);

  const pose: Pose = done ? v.mood : !answered ? "think" : right ? "cheer" : "oops";

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [index, done]);

  // Keyboard: 1-4 or A-D answer, Enter goes on.
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (done || e.metaKey || e.ctrlKey || e.altKey) return;
      const t = e.target instanceof Element ? e.target : null;
      if (t?.closest("input, textarea, select")) return;
      const k = e.key.toLowerCase();
      const n = k.length === 1 ? Math.max("1234".indexOf(k), "abcd".indexOf(k)) : -1;
      if (!answered && n >= 0) {
        e.preventDefault();
        onPick(n);
      } else if (answered && k === "enter" && t?.tagName !== "BUTTON" && t?.tagName !== "A") {
        e.preventDefault();
        onNext();
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [answered, done, onPick, onNext]);

  return (
    <div className="room relative grid min-h-full content-between overflow-hidden" style={{ "--tone": tone } as React.CSSProperties}>
      {/* wall and decoration */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,#0c1a2f_0%,#0a1628_78%,#132440_78%,#0d1b31_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[78%] bg-[repeating-linear-gradient(90deg,transparent_0_79px,rgb(255_255_255/0.025)_79px_80px)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[22%] bg-[repeating-linear-gradient(90deg,transparent_0_119px,rgb(0_0_0/0.25)_119px_121px)]" />
      <div className="room-lamp pointer-events-none absolute left-1/2 top-0 -z-10 h-[360px] w-[620px] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgb(255_216_102/0.16),transparent_65%)]" />

      {/* the chalkboard */}
      <div className="relative mx-3 mt-4 sm:mx-8 sm:mt-8 lg:mx-14">
        <div className="board relative rounded-md p-2.5 sm:p-3.5">
          <div className="board-face relative grid min-h-[360px] content-start gap-6 overflow-hidden rounded-sm px-5 py-6 sm:px-9 sm:py-8">
            {done ? (
              <div key="result" className="chalk-in grid content-start gap-5">
                <p className="t-label text-[#cfe3d6]/70">
                  sala/{track.code} · resultado
                </p>
                <h2 ref={heading} tabIndex={-1} className="t-h2 outline-none text-[#f3f6ee]">
                  <span className="tabular-nums" style={{ color: "var(--tone)" }}>
                    {score}/{rounds.length}
                  </span>{" "}
                  {v.title}
                </h2>
                <p className="max-w-[56ch] text-[1.0625rem] text-[#dfe9e1]">{v.text}</p>
                <div className="flex flex-wrap gap-1.5" aria-label="Respostas por pergunta">
                  {rounds.map((r, i) => (
                    <span
                      key={i}
                      title={`Pergunta ${i + 1}: ${picks[i] === r.answer ? "certa" : "errada"}`}
                      className={`t-mono grid h-8 w-8 place-items-center rounded-full border-2 text-[0.75rem] ${
                        picks[i] === r.answer ? "border-[#7ee7a8] text-[#7ee7a8]" : "border-[#ff8a80] text-[#ff8a80]"
                      }`}
                    >
                      {picks[i] === r.answer ? "✓" : "✗"}
                    </span>
                  ))}
                </div>
                <div className="mt-2 flex flex-wrap gap-3">
                  <button type="button" onClick={onRetry} className="btn">
                    Novo desafio <span className="arrow" aria-hidden="true">↻</span>
                  </button>
                  <Link href={`/contactos?inscricao=1&formacao=${track.slug}`} className="btn btn-ghost bg-black/20!">
                    Inscrever-me nesta formação
                  </Link>
                  <button type="button" onClick={onLeave} className="t-mono px-2 text-[0.8125rem] text-[#cfe3d6]/80 hover:text-white">
                    ← sair da sala
                  </button>
                </div>
              </div>
            ) : (
              <div key={index} className="grid content-start gap-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <p className="t-label text-[#cfe3d6]/70">
                    pergunta {String(index + 1).padStart(2, "0")}/{rounds.length}
                  </p>
                  <span className="t-label rounded-full border border-[#cfe3d6]/30 px-2 py-0.5 text-[#cfe3d6]/80">{levelLabel(q.level)}</span>
                  <span className="t-label ml-auto tabular-nums text-[#cfe3d6]/70">
                    acertos <span style={{ color: "var(--tone)" }}>{score}</span>
                  </span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-black/25" aria-hidden="true">
                  <span className="block h-full rounded-full transition-[width] duration-500" style={{ width: `${((index + (answered ? 1 : 0)) / rounds.length) * 100}%`, background: "var(--tone)" }} />
                </div>
                <h2 ref={heading} tabIndex={-1} className="chalk-in t-h3 max-w-[40ch] text-[clamp(1.3rem,2.3vw,1.9rem)]! leading-snug! text-[#f3f6ee] outline-none">
                  <Rich text={q.text} />
                </h2>
                <ol className="grid gap-3 md:grid-cols-2" aria-label="Respostas">
                  {q.options.map((o, i) => {
                    const isAnswer = i === q.answer;
                    const isPick = i === pick;
                    const state = !answered ? "idle" : isAnswer ? "right" : isPick ? "wrong" : "dim";
                    return (
                      <li key={i} className="chalk-in" style={{ animationDelay: `${120 + i * 80}ms` }}>
                        <button
                          type="button"
                          disabled={answered}
                          onClick={() => onPick(i)}
                          data-state={state}
                          className="opt group flex h-full w-full items-start gap-3 rounded-md border-2 px-4 py-3.5 text-left text-[1rem] leading-snug"
                        >
                          <span className="opt-key t-mono grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 text-[0.8125rem] font-semibold">
                            {state === "right" ? "✓" : state === "wrong" ? "✗" : LETTERS[i]}
                          </span>
                          <span className="pt-0.5">
                            <Rich text={o} />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
                <div className="flex min-h-12 flex-wrap items-center justify-between gap-3">
                  <p role="status" aria-live="polite" className="text-[0.9375rem] text-[#dfe9e1]">
                    {!answered ? (
                      <span className="t-mono text-[0.75rem] text-[#cfe3d6]/55">teclas 1–4 ou A–D</span>
                    ) : right ? (
                      <span className="text-[#7ee7a8]">Certo! ✓</span>
                    ) : (
                      <span>
                        <span className="text-[#ff8a80]">Não foi desta.</span> A resposta certa é a {LETTERS[q.answer]}.
                      </span>
                    )}
                  </p>
                  {answered ? (
                    <button type="button" onClick={onNext} className="btn chalk-in py-2.5!" autoFocus>
                      {index + 1 < rounds.length ? "Próxima" : "Ver resultado"} <span className="arrow" aria-hidden="true">→</span>
                    </button>
                  ) : null}
                </div>
              </div>
            )}
            <span className="pointer-events-none absolute right-4 top-3 select-none font-[cursive] text-[0.8rem] text-white/15" aria-hidden="true">
              suez academy
            </span>
          </div>
          {/* chalk tray */}
          <div className="absolute inset-x-6 -bottom-1.5 h-3 rounded-sm bg-[#4a3220] shadow-[0_6px_10px_-4px_rgb(0_0_0/0.6)]">
            <span className="absolute -top-1.5 left-[14%] h-2 w-7 rounded-full bg-[#f3f1ea]" />
            <span className="absolute -top-1.5 left-[22%] h-2 w-5 rounded-full bg-[#ffd866]" />
            <span className="absolute -top-2 right-[18%] h-3 w-10 rounded-sm bg-[#2c2f36]" />
          </div>
        </div>
      </div>

      {/* floor: the student looks at the board, the desk on the right */}
      <div className="relative flex h-[150px] items-end justify-between px-6 sm:h-[170px] sm:px-16">
        <Student pose={pose} view="back" className="h-[130px] w-[70px] sm:h-[150px] sm:w-[80px]" />
        <div className="relative mb-3 hidden h-[78px] w-[180px] sm:block" aria-hidden="true">
          <span className="absolute bottom-[54px] left-[38px] h-[50px] w-[78px] rounded-t-md border-2 border-line-strong bg-ground">
            <span className="t-mono grid h-full place-items-center text-[1.1rem]" style={{ color: "var(--tone)" }}>
              {track.glyph}
            </span>
          </span>
          <span className="absolute bottom-[50px] left-[28px] h-1.5 w-[98px] rounded-sm bg-line-strong" />
          <span className="absolute inset-x-0 bottom-[38px] h-3 rounded-sm bg-[#4a3220]" />
          <span className="absolute bottom-0 left-3 h-[40px] w-2 bg-[#3a2718]" />
          <span className="absolute bottom-0 right-3 h-[40px] w-2 bg-[#3a2718]" />
          <span className="absolute -right-10 bottom-0 h-8 w-7 rounded-b-md bg-[#5b3d22]" />
          <span className="absolute -right-12 bottom-7 h-9 w-11 rounded-full bg-[#2f7a4f]" />
          <span className="absolute -right-8 bottom-12 h-7 w-7 rounded-full bg-[#3c9463]" />
        </div>
      </div>

      <style>{`
        .room { animation: room-in 700ms var(--ease-out) both; }
        .board { background: linear-gradient(135deg, #6b4a2e, #4a3220); box-shadow: 0 30px 60px -30px rgb(0 0 0 / 0.9), inset 0 0 0 1px rgb(255 255 255 / 0.06); }
        .board-face {
          background:
            radial-gradient(ellipse at 20% 15%, rgb(255 255 255 / 0.07), transparent 55%),
            radial-gradient(ellipse at 85% 90%, rgb(255 255 255 / 0.05), transparent 50%),
            linear-gradient(160deg, #18392f, #10291f);
          box-shadow: inset 0 0 40px rgb(0 0 0 / 0.45);
          font-family: var(--font-sans);
          text-shadow: 0 0 1px rgb(255 255 255 / 0.25);
        }
        .opt { border-color: rgb(207 227 214 / 0.28); color: #eef3ea; background: rgb(0 0 0 / 0.12); transition: border-color 180ms, background 180ms, transform 180ms var(--ease-hover), opacity 300ms; }
        .opt .opt-key { border-color: rgb(207 227 214 / 0.45); color: #eef3ea; }
        .opt[data-state="idle"]:hover { border-color: var(--tone); background: rgb(255 255 255 / 0.06); transform: translateY(-2px); }
        .opt[data-state="idle"]:hover .opt-key { border-color: var(--tone); color: var(--tone); }
        .opt[data-state="right"] { border-color: #7ee7a8; background: rgb(126 231 168 / 0.12); }
        .opt[data-state="right"] .opt-key { border-color: #7ee7a8; color: #7ee7a8; }
        .opt[data-state="wrong"] { border-color: #ff8a80; background: rgb(255 138 128 / 0.1); text-decoration: line-through; text-decoration-color: rgb(255 138 128 / 0.7); }
        .opt[data-state="wrong"] .opt-key { border-color: #ff8a80; color: #ff8a80; }
        .opt[data-state="dim"] { opacity: 0.45; }
        .opt:disabled { cursor: default; }
        .chalk-in { animation: chalk 650ms var(--ease-out) both; }
        .room-lamp { animation: lamp 7s ease-in-out infinite; transform-origin: top center; }
        @keyframes room-in { from { opacity: 0; transform: scale(1.06); } }
        @keyframes chalk { from { opacity: 0; clip-path: inset(0 100% 0 0); } to { opacity: 1; clip-path: inset(0 0 0 0); } }
        @keyframes lamp { 50% { opacity: 0.75; } }
        @media (prefers-reduced-motion: reduce) {
          .room, .chalk-in, .room-lamp { animation: none; }
          .opt { transition: none; }
          .opt[data-state="idle"]:hover { transform: none; }
        }
      `}</style>
    </div>
  );
}
