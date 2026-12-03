import type { RunState } from "./engine";
import { STORIES } from "./scrapbook";

/**
 * "The Morning After rates your night." Hidden during play, revealed on the obituary.
 * Roughly: time survived, the stories you saw through and the moments you made,
 * the risks you took (time in states, escapes), and how you chose to leave.
 * A short, chaotic night can beat a long, careful one.
 */

const PTS = {
  /** per minute until 3 AM, then the night is already won: less per minute after */
  perMinute: 2.4,
  perMinuteLate: 0.8,
  story: 200,
  rare: 300,
  vision: 250,
  blessed: 200,
  saved: 250,
  moment: 80,
  stateCard: 110,
  escape: 220,
  cleanEscape: 120,
  ending: { home: 250, dawn: 600, bath: 300, dj: 500 } as Record<string, number>,
};

/** Flags that mark a memorable moment (not bookkeeping like states or the vision). */
const BORING = /^(state:|save:|saved|oracle_|blessed|defied)/;

export interface Score {
  total: number;
  stars: 1 | 2 | 3 | 4 | 5;
  review: string;
  stories: number;
  states: number;
  rare: number;
  parts: { label: string; pts: number }[];
}

/** Star thresholds, tuned with the simulator: casual play ~2, careful ~3, adventurous 4–5. */
const STARS: [number, 1 | 2 | 3 | 4 | 5][] = [
  [5000, 5],
  [3600, 4],
  [2000, 3],
  [1000, 2],
  [0, 1],
];

const REVIEWS: Record<1 | 2 | 3 | 4 | 5, string> = {
  1: "A quiet one",
  2: "Respectable",
  3: "A proper night",
  4: "Chaotic but committed",
  5: "The stuff of legend",
};

export function scoreRun(run: RunState): Score {
  const end = run.over;
  const minutes = end?.minutes ?? run.minutes;
  const seen = run.used;
  const stories = STORIES.filter((s) => s.done.some((id) => seen.includes(id))).length;
  const rare = seen.filter((id) => id.startsWith("rare_")).length;
  const vision = run.flags.some((f) => f.startsWith("oracle_")) ? 1 : 0;
  const moments = run.flags.filter((f) => !BORING.test(f)).length;
  const special = end?.special ? (PTS.ending[end.special] ?? 0) : 0;

  const parts = [
    { label: "Time", pts: Math.round(Math.min(minutes, 360) * PTS.perMinute + Math.max(0, minutes - 360) * PTS.perMinuteLate) },
    { label: "Stories", pts: stories * PTS.story },
    { label: "Moments", pts: moments * PTS.moment + rare * PTS.rare + vision * PTS.vision + (run.flags.includes("blessed") ? PTS.blessed : 0) + (run.flags.includes("saved") ? PTS.saved : 0) },
    { label: "Risk", pts: run.stateCards * PTS.stateCard + run.escapes * PTS.escape + run.cleanEscapes * PTS.cleanEscape },
    { label: "Exit", pts: special },
  ].filter((p) => p.pts > 0);
  const total = parts.reduce((n, p) => n + p.pts, 0);
  const stars = STARS.find(([min]) => total >= min)![1];
  return { total, stars, review: REVIEWS[stars], stories, states: run.escapes, rare: rare + vision, parts };
}

export const starString = (n: number) => "★".repeat(n) + "☆".repeat(5 - n);
