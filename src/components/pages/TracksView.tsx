"use client";

import Link from "next/link";
import { levels, tracks } from "@/content/academy";
import { PageIntro, PageShell } from "@/components/site/PageShell";
import { TrackCard, toneVar } from "@/components/home/Sections";

export function TracksView() {
  return (
    <PageShell>
      <PageIntro
        label="// formacoes"
        title="Escolhe a tua trilha e começa a construir."
        lead="Onze especialidades práticas, organizadas do iniciante ao avançado, desenhadas por quem trabalha todos os dias em software, cloud, redes e produto."
        bit="Todas as trilhas têm squads e um projecto final 💪"
      />
      <nav className="shell -mt-4 mb-12 flex flex-wrap gap-2" aria-label="Saltar para um nível">
        {levels.map((l) => (
          <a key={l.id} href={`#${l.id}`} className="t-mono rounded border border-line-strong px-3 py-2 text-[0.8125rem] text-ink-soft transition-colors hover:border-suez hover:text-ink">
            {l.label.toLowerCase()}/ <span className="text-ink-faint">{tracks.filter((t) => t.level === l.id).length}</span>
          </a>
        ))}
        <Link href="/desafios" className="t-mono rounded border border-suez/50 px-3 py-2 text-[0.8125rem] text-suez transition-colors hover:bg-suez hover:text-on-suez">
          não sabes o teu nível? faz o desafio →
        </Link>
      </nav>

      {levels.map((l, li) => (
        <section key={l.id} id={l.id} className="shell scroll-mt-24 pb-16">
          <div data-reveal className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-line pt-6">
            <span className="t-label text-suez">0{li + 1}</span>
            <h2 className="t-h3">{l.label}</h2>
            <p className="text-ink-soft">{l.hint}</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tracks
              .filter((t) => t.level === l.id)
              .map((t) => (
                <TrackCard key={t.slug} track={t} />
              ))}
          </div>
        </section>
      ))}

      <section className="shell pb-(--section)">
        <h2 data-reveal className="t-label mb-6 text-ink-faint">// comparar trilhas</h2>
        <div data-reveal className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full min-w-[720px] text-left text-[0.9375rem]">
            <thead className="t-label bg-surface text-ink-faint">
              <tr>
                <th className="px-5 py-4 font-medium">trilha</th>
                <th className="px-5 py-4 font-medium">nível</th>
                <th className="px-5 py-4 font-medium">módulos</th>
                <th className="px-5 py-4 font-medium">stack</th>
                <th className="px-5 py-4 font-medium">projecto final</th>
              </tr>
            </thead>
            <tbody>
              {tracks.map((t) => (
                <tr key={t.slug} className="border-t border-line align-top transition-colors hover:bg-surface">
                  <td className="px-5 py-4">
                    <Link href={`/formacoes/${t.slug}`} className="font-semibold hover:underline" style={{ color: toneVar(t.tone) }}>
                      {t.code} · {t.title}
                    </Link>
                  </td>
                  <td className="t-mono px-5 py-4 text-ink-soft">{levels.find((l) => l.id === t.level)?.label.toLowerCase()}</td>
                  <td className="t-mono px-5 py-4 tabular-nums text-ink-soft">{t.modules.length}</td>
                  <td className="px-5 py-4 text-ink-soft">{t.stack.slice(0, 4).join(", ")}</td>
                  <td className="px-5 py-4 text-ink-soft">{t.project}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </PageShell>
  );
}
