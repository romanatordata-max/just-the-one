import { CARD_BY_ID, DECK } from "./deck";
import { ORACLE_CHANCE, ORACLE_TURNS, oracleCard } from "./oracle";
import type { Prophecy } from "./oracle";
import { RECOVER_HIGH, RECOVER_LOW, SAFE_HIGH, SAFE_LOW, SAVE_CHANCE, STATE_INFO, STATE_LIMIT, UNDERTOW, stateKey } from "./states";
import { DEFAULT_PROFILE, makeCast } from "./cast";
import type { Cast, Profile } from "./cast";
import type { ActiveState } from "./states";
import { STATS } from "./types";
import type { Card, Cond, Fx, Phase, Side, SpecialEnd, StatKey, ThemeKey } from "./types";

export const START_HOUR = 21; // 9:00 PM

export const PHASES: { at: number; hour: string; name: string; line: string }[] = [
  { at: 0, hour: "9 PM", name: "Polite Warmup", line: "Everyone is still using coasters." },
  { at: 120, hour: "11 PM", name: "Kitchen Bottleneck", line: "Forty people, one room. It’s the wrong room." },
  { at: 240, hour: "1 AM", name: "Chaotic Peak", line: "Someone has found the good speaker." },
  { at: 360, hour: "3 AM", name: "Gremlin Hours", line: "Nothing decided now will survive daylight." },
  { at: 540, hour: "6 AM", name: "Dawn Patrol", line: "The birds know. The birds have always known." },
  { at: 660, hour: "8 AM", name: "The Fry-Up", line: "Someone has found bacon. Nobody knows whose." },
  { at: 780, hour: "10 AM", name: "Hair of the Dog", line: "The party has quietly become brunch." },
];

export interface Ending {
  /** the meter that ended it, or null for an ending you chose */
  stat: StatKey | null;
  end: "low" | "high" | null;
  /** why a state ended the night: a second state on top, or one that lasted too long */
  how?: "double" | "lingered";
  /** the other state, when two at once finished you */
  also?: ActiveState;
  special?: SpecialEnd;
  minutes: number;
  turns: number;
  lastChoice: string;
  flags: string[];
}

export interface RunState {
  stats: Record<StatKey, number>;
  /** minutes since 9:00 PM */
  minutes: number;
  /** choices made so far */
  turn: number;
  used: string[];
  flags: string[];
  pending: { id: string; due: number }[];
  /** party momentum, -2 (prim) … +2 (rowdy). Pulls dignity along with it. */
  momentum: number;
  card: Card;
  lastGap: number;
  over: Ending | null;
  theme: ThemeKey | null;
  /** a vision's promise, waiting for its card */
  prophecy: Prophecy | null;
  /** the animal has spoken this run (it only speaks once) */
  oracleSeen: boolean;
  /** the turn the animal will speak on, if this run was chosen; null for most runs */
  oracleAt: number | null;
  /** one-turn message, shown as a banner */
  note: string | null;
  /** the prophecy the current vision card is carrying */
  pendingVision: Prophecy | null;
  /** meters that have tipped over the edge (see states.ts) */
  states: ActiveState[];
  /** for the score: cards played while in a state, and states climbed back out of */
  stateCards: number;
  escapes: number;
  /** escapes made with at least one card to spare */
  cleanEscapes: number;
  /** who you are and who's at the party (see cast.ts) */
  cast: Cast;
}

export type Dot = "s" | "l" | null;
/** Which way a choice pushes a meter: up, down, or not at all. */
export type Dir = 1 | -1 | 0;
type Rng = () => number;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export function phaseAt(minutes: number): Phase {
  for (let i = PHASES.length - 1; i > 0; i--) if (minutes >= PHASES[i].at) return i as Phase;
  return 0;
}

/** How hard things hit during the polite warm-up, when there's less at stake. */
export const WARMUP_SOFTNESS = 0.6;

/** Choices hit harder the later it gets, so an endless run still ends. Softer before 11 PM. */
export function intensity(minutes: number): number {
  if (minutes < 120) return WARMUP_SOFTNESS;
  // Builds through the night, then eases off once it's light: the morning is a slow burn, not a cliff.
  if (minutes <= 540) return 1 + (minutes - 120) / 240;
  return 2.75 + (minutes - 540) / 960;
}

export function scaled(fx: Fx, minutes: number): Fx {
  const m = intensity(minutes);
  const out: Fx = {};
  for (const k of STATS) {
    const v = fx[k];
    if (v) out[k] = Math.round(v * m);
  }
  return out;
}

/** Which way each meter moves if you pick this side (the choice itself, not the drift). */
export function directionOf(run: RunState, side: Side): Record<StatKey, Dir> {
  const fx = scaled(run.card[side].fx, run.minutes);
  const d = (k: StatKey): Dir => Math.sign(fx[k] ?? 0) as Dir;
  return { sobriety: d("sobriety"), cool: d("cool"), anxiety: d("anxiety"), dignity: d("dignity") };
}

/** Minutes a decision takes, by phase: time drags while everyone's polite and flies once it isn't. */
const GAPS: Record<Phase, number[]> = {
  0: [5, 10, 15],
  1: [10, 15, 20],
  2: [10, 15, 20, 25],
  3: [10, 15, 20, 25],
  4: [10, 15, 20, 25],
  5: [10, 15, 20, 25],
  6: [15, 20, 25, 30],
};

/** Reigns-style preview: which meters move and roughly how much, never the number. */
export function previewOf(run: RunState, side: Side): Record<StatKey, Dot> {
  const fx = scaled(run.card[side].fx, run.minutes);
  const dot = (k: StatKey): Dot => {
    const v = Math.abs(fx[k] ?? 0);
    return v === 0 ? null : v >= 10 ? "l" : "s";
  };
  return { sobriety: dot("sobriety"), cool: dot("cool"), anxiety: dot("anxiety"), dignity: dot("dignity") };
}

/** How rowdy the room is on its own at each phase, before your choices tip it. */
const ROOM_BIAS = [-0.5, 0, 0.5, 1, 0.5, 0, -0.5];

/** Which way dignity is being dragged this turn, and how hard. */
export function dignityPull(momentum: number, phase: Phase): number {
  const rowdy = rowdiness(momentum, phase);
  const mag = Math.abs(rowdy) >= 2 ? 2 : 1;
  return rowdy > 0 ? -mag : mag;
}

/** How rowdy the room is right now: your momentum plus the hour. */
export function rowdiness(momentum: number, phase: Phase): number {
  return momentum + ROOM_BIAS[phase];
}

/** Sobriety drift when you didn't drink: it creeps back, unless a rowdy room keeps topping up your cup. */
function soberDrift(momentum: number, phase: Phase): number {
  const r = rowdiness(momentum, phase);
  return r >= TOP_UP_AT ? -2 : r >= 1 ? 0 : 3;
}

/** Anxiety drift: the room gets to you, unless you're drunk enough not to notice. */
function anxietyDrift(sobriety: number, phase: Phase): number {
  if (sobriety < COURAGE_AT / 2) return -3;
  if (sobriety < COURAGE_AT) return -1;
  return phase >= 3 ? 3 : 2;
}

export const TOP_UP_AT = 1.5;
export const COURAGE_AT = 35;

/**
 * Passive drift applied on top of every choice:
 *  - sobriety creeps up unless you drank, or the room is rowdy enough to keep refilling you
 *  - coolness wears off unless you did something cool
 *  - anxiety rises as the room gets louder, unless you're drunk (liquid courage)
 *  - dignity follows the party's momentum
 */
export function driftFor(momentum: number, phase: Phase, fx: Fx, stats: Record<StatKey, number>): Record<StatKey, number> {
  const soft = (v: number) => (phase === 0 ? Math.round(v * WARMUP_SOFTNESS) : v);
  return {
    sobriety: (fx.sobriety ?? 0) < 0 ? 0 : soft(soberDrift(momentum, phase)),
    cool: (fx.cool ?? 0) > 0 ? 0 : soft(-2),
    anxiety: soft(anxietyDrift(stats.sobriety, phase)),
    dignity: soft(dignityPull(momentum, phase)),
  };
}

/** Direction each meter drifts if left alone, for the little arrows on the HUD. */
export function driftArrows(run: RunState): Record<StatKey, 1 | -1> {
  const phase = phaseAt(run.minutes);
  return {
    sobriety: soberDrift(run.momentum, phase) > 0 ? 1 : -1,
    cool: -1,
    anxiety: anxietyDrift(run.stats.sobriety, phase) > 0 ? 1 : -1,
    dignity: dignityPull(run.momentum, phase) > 0 ? 1 : -1,
  };
}

function pick<T>(items: T[], weight: (t: T) => number, rng: Rng): T {
  const total = items.reduce((n, it) => n + weight(it), 0);
  let r = rng() * total;
  for (const it of items) {
    r -= weight(it);
    if (r <= 0) return it;
  }
  return items[items.length - 1];
}

type DrawState = Pick<
  RunState,
  "minutes" | "turn" | "used" | "pending" | "card" | "stats" | "flags" | "theme" | "prophecy" | "oracleSeen" | "oracleAt" | "states" | "cast"
>;

function holds(cond: Cond | undefined, run: DrawState): boolean {
  if (!cond) return true;
  if (cond.stat) {
    const v = run.stats[cond.stat];
    if (cond.below !== undefined && !(v < cond.below)) return false;
    if (cond.above !== undefined && !(v > cond.above)) return false;
  }
  if (cond.minMinutes !== undefined && run.minutes < cond.minMinutes) return false;
  if (cond.maxMinutes !== undefined && run.minutes > cond.maxMinutes) return false;
  if (cond.flag && !run.flags.includes(cond.flag)) return false;
  if (cond.state && !run.states.some((s) => s.key === cond.state)) return false;
  return true;
}

/** Draw weight: arc starters and live meter-reactive cards come up more often. */
function weightOf(c: Card): number {
  if (c.weight !== undefined) return c.weight;
  if (c.when?.stat) return 3;
  return c.starter ? 2.4 : 1;
}

/**
 * Half the time a card is dealt with its choices swapped, so neither side is "the wild one"
 * and swiping the same way every time is no better than not reading at all.
 */
function deal(card: Card, rng: Rng): Card {
  return rng() < 0.5 ? { ...card, left: card.right, right: card.left, mirrored: !card.mirrored } : card;
}

const flip = (s: Side): Side => (s === "left" ? "right" : "left");

function draw(run: DrawState, rng: Rng): { card: Card; used: string[]; pending: RunState["pending"]; oracle?: Prophecy } {
  const d = drawRaw(run, rng);
  return { ...d, card: deal(d.card, rng) };
}

function drawRaw(
  run: DrawState,
  rng: Rng,
): { card: Card; used: string[]; pending: RunState["pending"]; oracle?: Prophecy } {
  const phase = phaseAt(run.minutes);
  let used = run.used;
  const pending = [...run.pending];

  // 0. On a state's very last card, once a night at most, a second chance may turn up.
  const lastCard = run.states.find((s) => s.turns === STATE_LIMIT - 1);
  if (lastCard && !used.some((id) => id.startsWith("save_")) && rng() < SAVE_CHANCE) {
    const save = DECK.find((c) => c.saveFor === lastCard.key);
    if (save) return { card: save, used: [...used, save.id], pending };
  }

  // 1. A follow-up that has come due always jumps the queue.
  const dueAt = pending.findIndex((p) => {
    const c = CARD_BY_ID[p.id];
    return c && p.due <= run.turn && (c.minPhase ?? 0) <= phase && onTime(c, phase) && holds(c.when, run) && !used.includes(p.id);
  });
  if (dueAt >= 0) {
    const [p] = pending.splice(dueAt, 1);
    return { card: CARD_BY_ID[p.id], used: [...used, p.id], pending };
  }

  // 2. Very rarely, an animal speaks.
  if (run.oracleAt !== null && !run.oracleSeen && !run.prophecy && run.turn >= run.oracleAt) {
    const vision = oracleCard({ phase, used, theme: run.theme, rng });
    if (vision) return { card: vision.card, used, pending, oracle: vision.prophecy };
  }

  // 3. Otherwise a fresh card from this phase, with the odd evergreen mixed in.
  const ok = (c: Card) =>
    !used.includes(c.id) &&
    !c.saveFor &&
    (!c.forYou || c.forYou.includes(run.cast.you)) &&
    (!c.theme || c.theme === run.theme) &&
    !(run.theme && c.notIn?.includes(run.theme)) &&
    holds(c.when, run);
  const fresh = (test: (c: Card) => boolean) => DECK.filter((c) => test(c) && ok(c));
  let pool = fresh((c) => c.pool === phase);
  const any = fresh((c) => c.pool === "any");
  // While you're in a state, its own cards come thick and fast.
  const inState = any.filter((c) => c.when?.state);
  // A meter-reactive thought that's live gets a fair shot at cutting in.
  const urgent = any.filter((c) => c.when?.stat);
  if (inState.length && rng() < 0.5) pool = inState;
  else if (urgent.length && rng() < 0.35) pool = urgent;
  else if (any.length && (pool.length === 0 || rng() < 0.16)) pool = any;

  // 4. Phase ran dry: borrow leftovers from the phase before (never the 9 PM arrivals,
  //    and never night-time cards once it's light).
  const floor = phase >= 4 ? 4 : 1;
  for (let p = phase - 1; pool.length === 0 && p >= floor; p--) pool = fresh((c) => c.pool === p);

  // 5. Truly everything seen: the night is long enough that late cards may come round again.
  if (pool.length === 0) {
    const recycle = new Set(
      DECK.filter(
        (c) =>
          (c.pool === "any" || (phase >= 4 ? typeof c.pool === "number" && c.pool >= 4 && c.pool <= phase : c.pool === 3)) &&
          !c.when &&
          !c.weight,
      ).map((c) => c.id),
    );
    used = used.filter((id) => !recycle.has(id) || id === run.card.id);
    pool = DECK.filter(
      (c) => recycle.has(c.id) && !used.includes(c.id) && (!c.theme || c.theme === run.theme) && !(run.theme && c.notIn?.includes(run.theme)),
    );
  }

  const card = pick(pool, weightOf, rng);
  return { card, used: [...used, card.id], pending };
}

/** A card that belongs to a time of night only turns up then: never early, and no night cards once it's light. */
function onTime(c: Card, phase: Phase): boolean {
  if (typeof c.pool !== "number") return true;
  if (c.pool > phase) return false;
  if (phase >= 4 && c.pool < 4) return false;
  return true;
}

export function newRun(rng: Rng = Math.random, theme: ThemeKey | null = null, profile: Profile = DEFAULT_PROFILE): RunState {
  const [lo, hi] = ORACLE_TURNS;
  const oracleAt = rng() < ORACLE_CHANCE ? lo + Math.floor(rng() * (hi - lo + 1)) : null;
  const blank: RunState = {
    oracleAt,
    stats: { sobriety: 50, cool: 50, anxiety: 50, dignity: 50 },
    minutes: 0,
    turn: 0,
    used: [],
    flags: [],
    pending: [],
    momentum: 0,
    card: DECK[0],
    lastGap: 0,
    over: null,
    theme,
    prophecy: null,
    oracleSeen: false,
    note: null,
    pendingVision: null,
    states: [],
    stateCards: 0,
    escapes: 0,
    cleanEscapes: 0,
    cast: makeCast(profile, rng),
  };
  const first = draw(blank, rng);
  return { ...blank, used: first.used, card: first.card };
}

const BLESSING = 0.55;
const DEFIANCE: Fx = { anxiety: 10, cool: -6 };

export function choose(run: RunState, side: Side, rng: Rng = Math.random): RunState {
  if (run.over) return run;
  const choice = run.card[side];
  const phase = phaseAt(run.minutes);
  const fx = scaled(choice.fx, run.minutes);
  const drift = driftFor(run.momentum, phase, fx, run.stats);

  const gaps = GAPS[phase];
  const gap = gaps[Math.floor(rng() * gaps.length)];
  const minutes = run.minutes + gap;
  const turn = run.turn + 1;

  let flags = choice.flag && !run.flags.includes(choice.flag) ? [...run.flags, choice.flag] : run.flags;
  let note: string | null = null;
  let prophecy = run.prophecy;
  let oracleSeen = run.oracleSeen;
  const extra: Fx = {};

  // The vision: whatever you said, fate is now in motion.
  if (run.card.kind === "oracle" && run.pendingVision) {
    prophecy = run.pendingVision;
    oracleSeen = true;
    const who = run.card.who;
    flags = [...flags, run.card.art && "s" in run.card.art && run.card.art.s === "dog" ? "oracle_dog" : "oracle_cat"];
    note = side === "left" ? `${who} nods. It is written.` : `${who} sighs. It is written anyway.`;
  } else if (prophecy && run.card.id === prophecy.id) {
    // The foretold moment.
    // the prophecy names the choice, not the side, so undo any swap before comparing
    const asWritten = run.card.mirrored ? flip(side) : side;
    if (asWritten === prophecy.side) {
      flags = [...flags, "blessed"];
      note = "The prophecy is fulfilled. A great calm settles over you.";
    } else {
      flags = [...flags, "defied"];
      note = "You defied the prophecy. Somewhere, an animal turns its back.";
      Object.assign(extra, DEFIANCE);
    }
    prophecy = null;
  }

  const stats = { ...run.stats };
  for (const k of STATS) {
    let raw = stats[k] + (fx[k] ?? 0) + drift[k] + (extra[k] ?? 0);
    const inState = run.states.find((s) => s.stat === k);
    if (inState) raw += inState.end === "low" ? -UNDERTOW : UNDERTOW;
    if (flags.includes("blessed") && !run.flags.includes("blessed")) raw = Math.round(raw + (50 - raw) * BLESSING);
    stats[k] = clamp(raw, 0, 100);
  }

  // A second chance: the state's meter snaps back to safe ground (and counts as an escape below).
  if (choice.save && run.card.saveFor) {
    const s = run.states.find((x) => x.key === run.card.saveFor);
    if (s) {
      stats[s.stat] = s.end === "low" ? SAFE_LOW : SAFE_HIGH;
      flags = [...flags, "saved", `save:${s.key}`];
    }
  }

  // States: age the ones you're in, let go of any you've pulled back from, tip into new ones.
  let states: ActiveState[] = [];
  const notes: string[] = [];
  let escapes = run.escapes;
  let cleanEscapes = run.cleanEscapes;
  for (const s of run.states) {
    const v = stats[s.stat];
    const recovered = s.end === "low" ? v >= RECOVER_LOW : v <= RECOVER_HIGH;
    if (recovered) {
      notes.push(STATE_INFO[s.key].leave);
      escapes++;
      if (s.turns + 1 < STATE_LIMIT) cleanEscapes++;
    } else states.push({ ...s, turns: s.turns + 1 });
  }
  for (const k of STATS) {
    const end = stats[k] <= 0 ? "low" : stats[k] >= 100 ? "high" : null;
    if (!end || states.some((s) => s.stat === k)) continue;
    const key = stateKey(k, end);
    states = [...states, { key, stat: k, end, turns: 0 }];
    notes.push(`${STATE_INFO[key].enter} Pull it back within ${STATE_LIMIT} cards.`);
    if (!flags.includes(`state:${key}`)) flags = [...flags, `state:${key}`];
  }
  if (notes.length) note = [note, ...notes].filter(Boolean).join(" ");

  let fatal: { stat: StatKey; end: "low" | "high"; how: "double" | "lingered"; also?: ActiveState } | null = null;
  if (states.length >= 2) {
    const [first, second] = [...states].sort((a, b) => b.turns - a.turns);
    fatal = { stat: first.stat, end: first.end, how: "double", also: second };
  } else {
    const worn = states.find((s) => s.turns >= STATE_LIMIT);
    if (worn) fatal = { stat: worn.stat, end: worn.end, how: "lingered" };
  }

  const wild = (fx.dignity ?? 0) < 0 || (fx.sobriety ?? 0) < 0;
  const momentum = clamp(run.momentum + (wild ? 1 : -1), -2, 2);
  const pending = [...run.pending];
  const schedule = (id: string, lo: number, hi: number) => {
    if (pending.some((p) => p.id === id) || run.used.includes(id)) return;
    pending.push({ id, due: turn + lo + Math.floor(rng() * (hi - lo + 1)) });
  };
  for (const t of choice.then ?? []) schedule(t.id, t.wait[0], t.wait[1]);
  if (run.card.kind === "oracle" && prophecy) schedule(prophecy.id, 2, 5);

  const base: RunState = {
    ...run,
    stats,
    minutes,
    turn,
    momentum,
    flags,
    pending,
    lastGap: gap,
    prophecy,
    oracleSeen,
    note,
    pendingVision: null,
    states,
    stateCards: run.stateCards + (run.states.length ? 1 : 0),
    escapes,
    cleanEscapes,
  };
  if (choice.end) {
    return { ...base, over: { stat: null, end: null, special: choice.end, minutes, turns: turn, lastChoice: choice.label, flags } };
  }
  if (fatal) {
    return {
      ...base,
      over: { stat: fatal.stat, end: fatal.end, how: fatal.how, also: fatal.also, minutes, turns: turn, lastChoice: choice.label, flags },
    };
  }
  const next = draw(base, rng);
  return { ...base, card: next.card, used: next.used, pending: next.pending, pendingVision: next.oracle ?? null };
}

/* ───────────── time formatting ───────────── */

export function clockParts(minutes: number): { h: number; mm: string; ap: "AM" | "PM" } {
  const t = (START_HOUR * 60 + Math.round(minutes)) % 1440;
  const h24 = Math.floor(t / 60);
  return { h: h24 % 12 === 0 ? 12 : h24 % 12, mm: String(t % 60).padStart(2, "0"), ap: h24 < 12 ? "AM" : "PM" };
}

export function fmtClock(minutes: number): string {
  const p = clockParts(minutes);
  return `${p.h}:${p.mm} ${p.ap}`;
}

export function fmtDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h ${String(m).padStart(2, "0")}m` : `${m}m`;
}
