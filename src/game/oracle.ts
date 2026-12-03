import type { Card, Phase, Side } from "./types";

/**
 * Very rarely, a household animal reveals itself as a divine being and foretells one of your
 * upcoming decisions. Do what it says when the moment comes and you're blessed: every meter
 * is pulled back toward the middle. Defy it and the night gets a little harder.
 */

/**
 * Rolled once when a run starts: about 1 run in 100 is visited, however well you play.
 * The vision then arrives somewhere between these turns, early enough that most runs reach it.
 */
export const ORACLE_CHANCE = 0.0105;
export const ORACLE_TURNS: [number, number] = [4, 10];

export interface Prophecy {
  /** the card that will come */
  id: string;
  /** the answer fate wants */
  side: Side;
  /** the riddle, in the animal's voice */
  line: string;
}

export const PROPHECIES: Prophecy[] = [
  { id: "punch", side: "right", line: "A drowned bear will offer itself to you in a bowl. Refuse the bear." },
  { id: "kyle", side: "right", line: "A man will pour before he asks. Tell him you are pacing yourself." },
  { id: "fridge", side: "left", line: "You will stand before the cold door. Do not flee it. Become its keeper." },
  { id: "karaoke", side: "left", line: "A microphone attached to nothing will come to you. Sing into it anyway." },
  { id: "guitar", side: "left", line: "A man will tune a guitar. You alone can stop what comes next." },
  { id: "pizza", side: "right", line: "The bell will ring for you alone. Eat on the step. Twice." },
  { id: "lunch", side: "right", line: "You will find Monday in a box. Do not eat Monday." },
  { id: "toast", side: "right", line: "Words will rise in you like a toast. Swallow them." },
  { id: "mango", side: "left", line: "The last can tastes of mango. Drink it. It was always yours." },
  { id: "nap", side: "left", line: "The couch will call your name. Answer it, for one second only." },
  { id: "eggs", side: "left", line: "At first light, eggs will be shared. Wait for your eggs." },
  { id: "xmas_mistletoe", side: "right", line: "You will stand beneath the white berries. Step aside, child." },
];

interface Speaker {
  key: "cat" | "dog";
  name: string;
  /** opening, with {line} where the prophecy goes */
  text: string;
  heed: string;
  doubt: string;
  /** remembered for the obituary */
  flag: string;
}

export const SPEAKERS: Speaker[] = [
  {
    key: "cat",
    name: "Kevin",
    text: "Kevin the cat looks up. His eyes are glowing. A voice like warm thunder fills your skull: “{line}”",
    heed: "Bow to Kevin",
    doubt: "Put your drink down, slowly",
    flag: "oracle_cat",
  },
  {
    key: "dog",
    name: "Biscuit",
    text: "A dog nobody invited sits in front of you. When he speaks, it is ancient, and slightly wet: “{line}”",
    heed: "Kneel before the dog",
    doubt: "“Who let the dog talk?”",
    flag: "oracle_dog",
  },
];

/** Builds the vision card for this run, or null if no prophecy can still come true. */
export function oracleCard(opts: { phase: Phase; used: string[]; theme: string | null; rng: () => number }): {
  card: Card;
  prophecy: Prophecy;
  speaker: Speaker;
} | null {
  const { phase, used, theme, rng } = opts;
  const open = PROPHECIES.filter((p) => !used.includes(p.id) && (theme === "xmas" || !p.id.startsWith("xmas_")));
  if (!open.length) return null;
  // Prefer something still ahead tonight; anything unseen will do.
  // Prefer something from this part of the night, so it can come true soon and on time.
  const now = open.filter((p) => {
    const at = PHASE_OF[p.id];
    return at === undefined || at === phase;
  });
  const ahead = open.filter((p) => {
    const at = PHASE_OF[p.id];
    return at === undefined || at >= phase;
  });
  const pool = now.length ? now : ahead.length ? ahead : open;
  const prophecy = pool[Math.floor(rng() * pool.length)];
  const speaker = SPEAKERS[Math.floor(rng() * SPEAKERS.length)];
  const card: Card = {
    id: `oracle_${speaker.key}`,
    pool: "arc",
    who: speaker.name,
    kind: "oracle",
    tag: "A vision",
    art: { s: speaker.key, v: "divine", tone: "plum" },
    text: speaker.text.replace("{line}", prophecy.line),
    left: { label: speaker.heed, fx: { anxiety: -6 } },
    right: { label: speaker.doubt, fx: { sobriety: 6, anxiety: 4 } },
  };
  return { card, prophecy, speaker };
}

/** Where each prophesied card normally lives, so visions point forward in the night. */
const PHASE_OF: Record<string, number> = {
  punch: 1,
  kyle: 1,
  fridge: 1,
  karaoke: 2,
  guitar: 2,
  pizza: 2,
  lunch: 3,
  toast: 3,
  mango: 3,
  nap: 3,
  eggs: 4,
  xmas_mistletoe: 2,
};
