import { OCCASION_ORDER, THEMES } from "./themes";
import { STATE_INFO } from "./states";
import type { StateKey } from "./states";
import type { Ending } from "./engine";

/**
 * A collection of everything you've found across all your parties: storylines seen
 * through, ways the night ended, states you've been in, rare moments, occasions.
 * It rewards playing in character and chasing stories, not just balancing meters.
 */

export interface Entry {
  id: string;
  name: string;
  /** how to find it, shown once found */
  hint?: string;
}

/** A storyline counts once you reach any of its final cards. */
export const STORIES: (Entry & { done: string[] })[] = [
  { id: "gareth", name: "The stranger who knows your name", done: ["gareth_gossip", "gareth_dave"] },
  { id: "hummus", name: "Hummus wars", done: ["marcus_count", "cheese_shop"] },
  { id: "coat", name: "The coat", done: ["coat_pile", "coat_leaving"] },
  { id: "gerald", name: "Gerald’s gin", done: ["gerald_drink"] },
  { id: "sam", name: "Sam", done: ["sam_leaving"] },
  { id: "kyle", name: "Shot buddy", done: ["kyle_cry", "kyle_chant"] },
  { id: "song", name: "One song", done: ["priya_knows"] },
  { id: "soap", name: "The shell soap", done: ["soap_inquiry"] },
  { id: "desmond", name: "The podcast", done: ["desmond_live"] },
  { id: "keys", name: "The keys", done: ["keys_found"] },
  { id: "clive", name: "Clive is here", done: ["uber_clive"] },
  { id: "marco", name: "Marco", done: ["marco_exit"] },
  { id: "neighbour", name: "The neighbour", done: ["nb_return"] },
  { id: "hey", name: "hey.", done: ["ex_k"] },
  { id: "rug", name: "The rug", done: ["rug_found"] },
  { id: "kevin", name: "Kevin on the roof", done: ["kevin_roof"] },
  { id: "phone", name: "Your phone", done: ["phone_ring", "phone_back"] },
  { id: "bev", name: "The karaoke final", done: ["bev_final"] },
  { id: "canal", name: "The canal boat", done: ["bday_card_read"] },
  { id: "firewood", name: "The firewood", done: ["bday_firewood"] },
  { id: "jess", name: "Melbourne", done: ["jess_cry"] },
  { id: "ring", name: "The ring", done: ["eng_lost"] },
  { id: "resolution", name: "Your resolution", done: ["nye_read"] },
  { id: "santa", name: "Secret Santa", done: ["xmas_reveal"] },
];

export const ENDINGS: Entry[] = [
  { id: "sobriety-low", name: "Blackout" },
  { id: "sobriety-high", name: "Painfully Sober" },
  { id: "cool-low", name: "Social Exile" },
  { id: "cool-high", name: "Too Cool for This" },
  { id: "anxiety-low", name: "Delusional Overconfidence" },
  { id: "anxiety-high", name: "Full Meltdown" },
  { id: "dignity-low", name: "Total Shame" },
  { id: "dignity-high", name: "Terminal Uptightness" },
  { id: "home", name: "A Person of Your Word" },
  { id: "dawn", name: "Last One Standing" },
  { id: "bath", name: "Out for the Count" },
  { id: "dj", name: "Resident DJ" },
];

export const RARE: Entry[] = [
  { id: "oracle_cat", name: "Kevin speaks" },
  { id: "oracle_dog", name: "Biscuit speaks" },
  { id: "rare_lookalike", name: "A famous face" },
  { id: "rare_powercut", name: "The power cut" },
  { id: "rare_alarm", name: "The fire alarm" },
  { id: "rare_proposal", name: "A stranger’s proposal" },
  { id: "rare_fox", name: "The fox" },
  { id: "rare_ghost", name: "The ghost" },
];

export const SAVES: Entry[] = [
  { id: "sobriety-low", name: "Second wind" },
  { id: "cool-low", name: "The gorgeous stranger" },
  { id: "sobriety-high", name: "Dana’s pantry gin" },
  { id: "cool-high", name: "Mum on speaker" },
  { id: "anxiety-low", name: "Off the chair" },
  { id: "anxiety-high", name: "Kevin’s purr" },
  { id: "dignity-low", name: "The paddling pool" },
  { id: "dignity-high", name: "Your song" },
];

export const STATES: Entry[] = (Object.keys(STATE_INFO) as StateKey[]).map((k) => ({ id: k, name: STATE_INFO[k].name }));

export const OCCASIONS: Entry[] = OCCASION_ORDER.map((t) => ({ id: t, name: THEMES[t].name }));

export const SECTIONS = [
  { key: "stories", title: "Stories", items: STORIES as Entry[] },
  { key: "endings", title: "Endings", items: ENDINGS },
  { key: "states", title: "States", items: STATES },
  { key: "saves", title: "Second chances", items: SAVES },
  { key: "rare", title: "Rare moments", items: RARE },
  { key: "occasions", title: "Occasions", items: OCCASIONS },
] as const;

export type SectionKey = (typeof SECTIONS)[number]["key"];
export type Book = Record<SectionKey, string[]>;

const KEY = "just-the-one.scrapbook";
const empty = (): Book => ({ stories: [], endings: [], states: [], saves: [], rare: [], occasions: [] });

export function loadBook(): Book {
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as Partial<Book> | null;
    return { ...empty(), ...(raw ?? {}) };
  } catch {
    return empty();
  }
}

function saveBook(b: Book) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(b));
  } catch {
    /* fine: the scrapbook just won't persist */
  }
}

export const total = SECTIONS.reduce((n, s) => n + s.items.length, 0);
export const found = (b: Book) => SECTIONS.reduce((n, s) => n + b[s.key].filter((id) => s.items.some((i) => i.id === id)).length, 0);

/** Add whatever a finished (or ongoing) night uncovered. Returns the names of anything new. */
export function record(add: Partial<Book>): string[] {
  const b = loadBook();
  const fresh: string[] = [];
  for (const s of SECTIONS) {
    for (const id of add[s.key] ?? []) {
      if (b[s.key].includes(id)) continue;
      const item = s.items.find((i) => i.id === id);
      if (!item) continue;
      b[s.key] = [...b[s.key], id];
      fresh.push(item.name);
    }
  }
  if (fresh.length) saveBook(b);
  return fresh;
}

/** Everything a run has uncovered, worked out from the cards it saw and how it ended. */
export function fromRun(seen: string[], flags: string[], theme: string | null, ending: Ending | null): Partial<Book> {
  return {
    stories: STORIES.filter((s) => s.done.some((id) => seen.includes(id))).map((s) => s.id),
    rare: [
      ...RARE.filter((r) => seen.includes(r.id)).map((r) => r.id),
      ...(flags.includes("oracle_cat") ? ["oracle_cat"] : []),
      ...(flags.includes("oracle_dog") ? ["oracle_dog"] : []),
    ],
    states: flags.filter((f) => f.startsWith("state:")).map((f) => f.slice(6)),
    saves: flags.filter((f) => f.startsWith("save:")).map((f) => f.slice(5)),
    occasions: theme ? [theme] : [],
    endings: ending ? [ending.special ?? `${ending.stat}-${ending.end}`] : [],
  };
}
