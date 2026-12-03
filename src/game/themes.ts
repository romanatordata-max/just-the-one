import type { ThemeKey } from "./types";

/**
 * Every party is one occasion. Four run all year; the calendar adds seasonal ones.
 * To add a theme: give it cards in deck.ts (theme: "key"), an entry here, and a month rule.
 */
export const THEMES: Record<ThemeKey, { name: string; line: string }> = {
  birthday: { name: "Dana’s 30th", line: "There’s a banner, a cake and a group chat called DANA 30." },
  housewarming: { name: "Dana’s housewarming", line: "New house, old friends, a lot of boxes." },
  leaving: { name: "Jess’s leaving do", line: "Jess moves to Melbourne on Tuesday. Allegedly." },
  engagement: { name: "Dana and Leon’s engagement party", line: "There’s a ring, a speech, and questions about your plans." },
  xmas: { name: "Dana’s Christmas party", line: "There’s a tree, a jumper and a Secret Santa you forgot." },
  nye: { name: "Dana’s New Year’s Eve party", line: "Three hours to midnight. Nobody has a plan for midnight." },
};

const YEAR_ROUND: ThemeKey[] = ["birthday", "housewarming", "leaving", "engagement"];

/** Every occasion, in the order the scrapbook lists them. */
export const OCCASION_ORDER: ThemeKey[] = [...YEAR_ROUND, "xmas", "nye"];

/** Which occasions can come up on this date, with how likely each is. */
export function themesOn(date: Date): [ThemeKey, number][] {
  const out: [ThemeKey, number][] = YEAR_ROUND.map((t) => [t, 1]);
  if (date.getMonth() === 11) out.push(["xmas", 2], ["nye", 2]);
  return out;
}

export function pickTheme(date: Date, rng: () => number): ThemeKey {
  const opts = themesOn(date);
  const total = opts.reduce((n, [, w]) => n + w, 0);
  let r = rng() * total;
  for (const [t, w] of opts) {
    r -= w;
    if (r <= 0) return t;
  }
  return opts[opts.length - 1][0];
}
