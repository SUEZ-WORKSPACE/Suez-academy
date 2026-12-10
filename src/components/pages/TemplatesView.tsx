"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { levels, templates, trackBySlug, tracks, type Level } from "@/content/academy";
import { say } from "@/lib/bit";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { toneVar } from "@/components/home/Sections";
import { TemplateCard } from "@/components/templates/TemplateCard";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

const STEPS = [
  { cmd: "git clone", title: "Clonas o template", text: "Cada template é um repositório pequeno, com a estrutura que usamos nas aulas." },
  { cmd: "code .", title: "Estudas a estrutura", text: "Percorres os ficheiros com o formador e percebes porque é que cada um existe." },
  { cmd: "git commit", title: "Fazes dele teu", text: "Mudas o problema, o design e o código até ser um projecto teu, pronto para o portfólio." },
];

export function TemplatesView() {
  const [track, setTrack] = useState("todos");
  const [level, setLevel] = useState<Level | "todos">("todos");
  const [query, setQuery] = useState("");

  const shown = useMemo(() => {
    const q = norm(query.trim());
    return templates.filter((t) => {
      const tr = trackBySlug(t.track);
      if (track !== "todos" && t.track !== track) return false;
      if (level !== "todos" && tr?.level !== level) return false;
      if (!q) return true;
      return norm([t.name, t.description, ...t.stack, tr?.title ?? ""].join(" ")).includes(q);
    });
  }, [track, level, query]);

  const withTemplates = tracks.filter((t) => templates.some((x) => x.track === t.slug));
  const stacks = new Set(templates.flatMap((t) => t.stack)).size;
  const reset = () => {
    setTrack("todos");
    setLevel("todos");
    setQuery("");
  };

  return (
    <PageShell>
      <PageIntro
        label="// templates"
        title="Templates prontos para começares a construir."
        lead="Projectos de partida que usamos nas aulas: clonas, estudas a estrutura e transformas no teu próprio projecto. Clica num cartão para ver os ficheiros."
        bit="Clica num cartão para o virar 🔄"
      >
        <dl className="mt-2 flex flex-wrap gap-x-10 gap-y-4">
          {[
            [templates.length, "templates"],
            [withTemplates.length, "formações"],
            [stacks, "tecnologias"],
          ].map(([n, l]) => (
            <div key={l} className="grid">
              <dt className="t-label order-2 text-ink-faint">{l}</dt>
              <dd className="t-h2 order-1 tabular-nums text-ink">{n}</dd>
            </div>
          ))}
        </dl>
      </PageIntro>

      <section className="shell pb-16">
        <ol className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.cmd} data-reveal className="grid content-start gap-2 bg-surface p-6">
              <p className="t-mono text-[0.8125rem] text-ink-faint">
                <span className="text-suez">0{i + 1}</span> <span className="text-str">$</span> {s.cmd}
              </p>
              <h2 className="t-h3 text-[1.25rem]!">{s.title}</h2>
              <p className="text-[0.9375rem] text-ink-soft">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="shell pb-(--section)">
        <div className="sticky top-[72px] z-20 -mx-(--gutter) mb-10 grid gap-3 border-b border-line bg-ground/90 px-(--gutter) py-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-3">
            <label className="relative min-w-0 flex-1 basis-64">
              <span className="sr-only">Pesquisar templates</span>
              <span className="t-mono pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[0.8125rem] text-suez">grep</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="react, docker, figma, 3d…"
                className="input t-mono min-h-11! py-2! pl-14! text-[0.875rem]"
              />
            </label>
            <div className="flex gap-1 rounded border border-line-strong p-1" role="radiogroup" aria-label="Filtrar por nível">
              {[{ id: "todos" as const, label: "todos os níveis" }, ...levels].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  role="radio"
                  aria-checked={level === l.id}
                  onClick={() => setLevel(l.id)}
                  className={`t-mono rounded-sm px-2.5 py-1.5 text-[0.75rem] transition-colors ${
                    level === l.id ? "bg-surface-2 text-ink" : "text-ink-faint hover:text-ink"
                  }`}
                >
                  {l.label.toLowerCase()}
                </button>
              ))}
            </div>
          </div>
          <div className="no-scrollbar -mx-(--gutter) flex gap-2 overflow-x-auto px-(--gutter)" role="toolbar" aria-label="Filtrar por formação">
            {[{ slug: "todos", title: "todas as formações", tone: "accent" as const }, ...withTemplates].map((t) => {
              const active = track === t.slug;
              const tone = toneVar(t.tone);
              const count = t.slug === "todos" ? templates.length : templates.filter((x) => x.track === t.slug).length;
              return (
                <button
                  key={t.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setTrack(t.slug);
                    if (t.slug !== "todos") say(`${count} template${count > 1 ? "s" : ""} de ${t.title.split(/[:&]/)[0].trim()} 📦`, "think");
                  }}
                  className={`t-mono flex shrink-0 items-center gap-2 rounded border px-3 py-1.5 text-[0.75rem] transition-colors ${
                    active ? "border-(--tone) bg-surface-2 text-ink" : "border-line-strong text-ink-soft hover:text-ink"
                  }`}
                  style={{ "--tone": tone } as React.CSSProperties}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: tone }} />
                  {t.title.split(/[:&]/)[0].trim().toLowerCase()}
                  <span className="text-ink-faint">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="t-label mb-5 text-ink-faint" role="status" aria-live="polite">
          {shown.length} {shown.length === 1 ? "resultado" : "resultados"}
        </p>

        {shown.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((t) => (
              <TemplateCard key={`${track}-${level}-${t.id}`} template={t} />
            ))}
          </div>
        ) : (
          <div className="win mx-auto max-w-xl">
            <div className="win-bar">
              <span className="win-dot" />
              <span className="win-dot" />
              <span className="win-dot" />
            </div>
            <div className="t-mono grid gap-3 p-6 text-[0.875rem]">
              <p>
                <span className="text-str">$</span> grep -r &quot;{query || "…"}&quot; templates/
              </p>
              <p className="text-ink-faint">0 resultados. Tenta outra palavra ou limpa os filtros.</p>
              <button type="button" onClick={reset} className="btn btn-ghost justify-self-start py-2!">
                Limpar filtros
              </button>
            </div>
          </div>
        )}
      </section>

      <section className="border-t border-line bg-surface">
        <div className="shell flex flex-wrap items-center justify-between gap-6 py-14">
          <div className="grid gap-2">
            <p className="t-label text-suez">// antes de clonar</p>
            <h2 className="t-h3 max-w-[30ch]">Não sabes por onde começar? Testa primeiro o que já sabes.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/desafios" className="btn">
              Fazer um desafio <span className="arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/formacoes" className="btn btn-ghost">
              Ver formações
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
