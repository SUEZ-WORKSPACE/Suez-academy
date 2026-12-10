import type { Level } from "../academy";
import { baseDaComputacao, fundamentosDeProgramacao, programacaoWeb } from "./base";
import { engenhariaDeSoftware, javascriptAnimacao3d, programacaoAssistidaIa } from "./codigo";
import { carreiraESoftSkills, cibersegurancaPratica, devopsECloud, productManagement, redesEInfraestrutura } from "./infra";
import type { Bank, Q } from "./types";

export type { Bank, Q };

/** The question bank of every track, keyed by track slug. Each track has about 50 questions. */
export const banks: Record<string, Bank> = {
  "base-da-computacao": baseDaComputacao,
  "fundamentos-de-programacao": fundamentosDeProgramacao,
  "programacao-web": programacaoWeb,
  "javascript-animacao-3d": javascriptAnimacao3d,
  "programacao-assistida-ia": programacaoAssistidaIa,
  "engenharia-de-software": engenhariaDeSoftware,
  "devops-e-cloud": devopsECloud,
  "redes-e-infraestrutura": redesEInfraestrutura,
  "ciberseguranca-pratica": cibersegurancaPratica,
  "product-management": productManagement,
  "carreira-e-soft-skills": carreiraESoftSkills,
};

export type Mode = Level | "misto";

/** A question ready to show: options shuffled, `answer` is the index of the right one. */
export type Round = { text: string; options: string[]; answer: number; level: Level };

export const ROUND_SIZE = 10;

export const bankSize = (slug: string) => {
  const b = banks[slug];
  return b ? b.iniciante.length + b.intermedio.length + b.avancado.length : 0;
};

function shuffle<T>(arr: T[]): T[] {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const toRound = (q: Q, level: Level): Round => {
  const options = shuffle([q[1], q[2], q[3], q[4]]);
  return { text: q[0], options, answer: options.indexOf(q[1]), level };
};

/**
 * Draws a random round of questions. "misto" climbs from beginner to advanced:
 * 4 iniciante, 3 intermédio, 3 avançado, in that order.
 */
export function drawRound(slug: string, mode: Mode, size = ROUND_SIZE): Round[] {
  const b = banks[slug];
  if (!b) return [];
  if (mode !== "misto") return shuffle(b[mode]).slice(0, size).map((q) => toRound(q, mode));
  const split: [Level, number][] = [["iniciante", Math.ceil(size * 0.4)], ["intermedio", Math.floor(size * 0.3)], ["avancado", 0]];
  split[2][1] = size - split[0][1] - split[1][1];
  return split.flatMap(([lvl, n]) => shuffle(b[lvl]).slice(0, n).map((q) => toRound(q, lvl)));
}
