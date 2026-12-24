// La transition « bass swap » de Handover, copiée de ~/handover/src/recipes (echange-basses).
// Comme dans l'appli, une seule liste de gestes décide de tout : ondes, boutons, consigne.

export type Control = "A.fader" | "A.low" | "B.play" | "B.fader" | "B.low";
export interface Move { control: Control; start: number; end: number; from: number; to: number; text: string }

export const START = -4;
export const END = 36;
export const BPM = 124;

/** low : 0 = basses coupées, 0,5 = position normale. */
export const MOVES: Move[] = [
  { control: "B.play", start: 0, end: 0, from: 0, to: 1, text: "Start track 2 on the first beat" },
  { control: "B.fader", start: 0, end: 16, from: 0, to: 1, text: "Gently bring up track 2’s volume" },
  { control: "A.low", start: 16, end: 16, from: 0.5, to: 0, text: "Cut track 1’s bass" },
  { control: "B.low", start: 16, end: 16, from: 0, to: 0.5, text: "Set track 2’s bass back to the middle" },
  { control: "A.fader", start: 20, end: 32, from: 1, to: 0, text: "Gently bring down track 1’s volume" },
];

/** Valeur d'une commande à un temps donné. */
export function valueAt(control: Control, beat: number): number {
  const moves = MOVES.filter((m) => m.control === control);
  let value = moves[0].from;
  for (const m of moves) {
    if (beat < m.start) break;
    value = beat >= m.end ? m.to : m.from + ((m.to - m.from) * (beat - m.start)) / (m.end - m.start);
  }
  return value;
}

/** Gestes à faire maintenant. Un geste instantané reste affiché deux temps. */
export const movesAt = (beat: number) =>
  MOVES.filter((m) => beat >= m.start && beat < Math.max(m.end, m.start + 2));

export interface Bar { beat: number; bass: number; rest: number }

/** Dessin des ondes : quatre barres par temps, le kick sur le premier quart. */
export function bars(side: "A" | "B"): Bar[] {
  const shape = side === "A" ? [1, 0.42, 0.66, 0.34] : [0.94, 0.36, 0.74, 0.46];
  return Array.from({ length: (END - START) * 4 }, (_, i) => {
    const beat = START + i / 4;
    const on = side === "A" || beat >= 0 ? 1 : 0;
    const volume = valueAt(`${side}.fader`, beat) * on;
    const low = Math.min(1, valueAt(`${side}.low`, beat) * 2);
    // Variation fixe : un dessin régulier, sans hasard entre deux constructions du site
    const wobble = 0.82 + 0.18 * Math.sin(i * 2.4 + (side === "A" ? 0 : 1.3));
    return { beat, bass: volume * low * shape[i % 4] * 0.62 * wobble, rest: volume * (0.16 + 0.22 * shape[(i + 2) % 4]) * wobble };
  });
}
