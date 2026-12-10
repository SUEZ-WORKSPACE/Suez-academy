import type { Level } from "../academy";

/**
 * One closed question: [pergunta, resposta certa, errada, errada, errada].
 * The right answer is always written first; the quiz shuffles the options.
 * Text between `backticks` is shown as code.
 */
export type Q = readonly [string, string, string, string, string];

export type Bank = Record<Level, Q[]>;
