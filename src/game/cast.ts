import type { ArtSpec, Card, PersonKey } from "./types";

/**
 * Who you are, and who's at the party with you.
 *
 * You pick Her, Him or Them, and who you're into. Your crowd (the people you bond with,
 * compete with or get stuck with) mirrors you; with Them, each is decided fresh every night.
 * Dana and the people tied to her story never change. Sam and the gorgeous stranger follow
 * who you're into. The running "Dave" joke becomes Debs or Dee.
 */
export type Pronoun = "her" | "him" | "them";
export type Into = "men" | "women" | "anyone";
export interface Profile {
  you: Pronoun;
  into: Into;
}
type G = "m" | "f";

type CastKey = "kyle" | "gareth" | "desmond" | "marcus" | "bev" | "vest" | "founder";
const BASE: Record<CastKey, G> = { kyle: "m", gareth: "m", desmond: "m", marcus: "m", bev: "f", vest: "m", founder: "m" };
const NAMES: Partial<Record<CastKey, Record<G, string>>> = {
  kyle: { m: "Kyle", f: "Kayleigh" },
  gareth: { m: "Gareth", f: "Gemma" },
  desmond: { m: "Desmond", f: "Delia" },
  marcus: { m: "Marcus", f: "Marcia" },
  bev: { m: "Bez", f: "Bev" },
};
/** Cards that belong to one mirrored character: their pronouns and portrait follow the cast. */
const OWNED: Record<string, CastKey> = {
  kyle: "kyle", kyle_buddy: "kyle", kyle_chant: "kyle", kyle_cry: "kyle", st_arm: "kyle",
  name: "gareth", gareth_tells: "gareth", gareth_intro: "gareth", gareth_dave: "gareth", gareth_gossip: "gareth",
  desmond: "desmond", desmond_guest: "desmond", desmond_live: "desmond",
  marcus_hummus: "marcus", marcus_count: "marcus",
  bev_karaoke: "bev", bev_final: "bev",
  vest: "vest",
  business: "founder",
};
/** Cards whose person is whoever you're into. */
const CRUSH: Record<string, true> = { sam_laugh: true, sam_almost: true, sam_leaving: true, save_pariah: true };

const PORTRAIT: Partial<Record<string, Record<G, PersonKey>>> = {
  kyle: { m: "kyle", f: "kyle_f" },
  gareth: { m: "gareth", f: "gareth_f" },
  desmond: { m: "desmond", f: "desmond_f" },
  marcus: { m: "marcus", f: "marcus_f" },
  bev: { m: "bev_m", f: "bev" },
  vest: { m: "vest", f: "vest_f" },
  founder: { m: "founder", f: "founder_f" },
  sam: { m: "sam_m", f: "sam" },
  hot_f: { m: "hot_m", f: "hot_f" },
};

export interface Cast {
  you: Pronoun;
  nick: string;
  crush: G;
  people: Record<CastKey, G>;
}

export const DEFAULT_PROFILE: Profile = { you: "them", into: "anyone" };

export function makeCast(p: Profile, rng: () => number): Cast {
  const pick = (): G => (rng() < 0.5 ? "m" : "f");
  const mine = (): G => (p.you === "her" ? "f" : p.you === "him" ? "m" : pick());
  const people = {} as Record<CastKey, G>;
  for (const k of Object.keys(BASE) as CastKey[]) people[k] = mine();
  return {
    you: p.you,
    nick: p.you === "her" ? "Debs" : p.you === "him" ? "Dave" : "Dee",
    crush: p.into === "men" ? "m" : p.into === "women" ? "f" : pick(),
    people,
  };
}

const SWAP_TO_F: [RegExp, string][] = [
  [/\bhis wife\b/g, "her husband"],
  [/\bA man\b/g, "A woman"],
  [/\bHe\b/g, "She"],
  [/\bhe\b/g, "she"],
  [/\bhimself\b/g, "herself"],
  [/\bhim\b/g, "her"],
  [/\bHis\b/g, "Her"],
  [/\bhis\b/g, "her"],
];
const SWAP_TO_M: [RegExp, string][] = [
  [/\bShe\b/g, "He"],
  [/\bshe\b/g, "he"],
  [/\bherself\b/g, "himself"],
];

/** Rewrites a line of text for tonight's cast. `owner` = the mirrored character it's about. */
export function castText(s: string, cast: Cast | null, owner?: CastKey): string {
  if (!cast) return s;
  let out = s;
  if (owner && cast.people[owner] !== BASE[owner]) {
    for (const [re, to] of cast.people[owner] === "f" ? SWAP_TO_F : SWAP_TO_M) out = out.replace(re, to);
  }
  for (const k of Object.keys(NAMES) as CastKey[]) {
    const n = NAMES[k]!;
    const from = n[BASE[k]];
    const to = n[cast.people[k]];
    if (from !== to) out = out.replace(new RegExp(`\\b${from}\\b`, "g"), to);
  }
  if (cast.nick !== "Dave") out = out.replace(/\bDave\b/g, cast.nick).replace(/\bDAVE\b/g, cast.nick.toUpperCase());
  return out;
}

function castArt(art: ArtSpec, g: G): ArtSpec {
  if (!("p" in art)) return art;
  const pair = PORTRAIT[art.p];
  return pair ? { ...art, p: pair[g] } : art;
}

/** The card as this player sees it: names, pronouns and portraits for tonight's cast. */
export function castCard(card: Card, cast: Cast | null): Card {
  if (!cast) return card;
  const owner = OWNED[card.id];
  const g = owner ? cast.people[owner] : CRUSH[card.id] ? cast.crush : null;
  const t = (s: string) => castText(s, cast, owner);
  return {
    ...card,
    who: t(card.who),
    text: t(card.text),
    art: g ? castArt(card.art, g) : card.art,
    left: { ...card.left, label: t(card.left.label) },
    right: { ...card.right, label: t(card.right.label) },
  };
}
