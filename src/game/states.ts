import type { StatKey } from "./types";

/**
 * Hitting the end of a meter no longer ends the night: you tip into a state.
 * The night ends if you're in two states at once, or stay in one for STATE_LIMIT cards
 * without pulling the meter back past its recovery line.
 */
export type StateKey = `${StatKey}-${"low" | "high"}`;

export const STATE_LIMIT = 4;
/** Pull back past these to snap out of a state (a little inside the edge, so it takes a real choice). */
export const RECOVER_LOW = 25;
export const RECOVER_HIGH = 75;
/** A state drags its meter further over the edge each card, so getting out takes a real choice. */
export const UNDERTOW = 4;
/** Chance a save card turns up on a state's last card (at most one save offered per night). */
export const SAVE_CHANCE = 0.25;
/** Where a save puts the meter back. */
export const SAFE_LOW = 40;
export const SAFE_HIGH = 60;

export interface ActiveState {
  key: StateKey;
  stat: StatKey;
  end: "low" | "high";
  /** cards played since it began */
  turns: number;
}

export const STATE_INFO: Record<StateKey, { name: string; short: string; enter: string; leave: string }> = {
  "sobriety-low": { name: "Wasted", short: "Wasted", enter: "You’re WASTED.", leave: "You’ve sobered up a bit. The room stops moving." },
  "sobriety-high": { name: "Stone-cold sober", short: "Sober!", enter: "You’re STONE-COLD SOBER.", leave: "A drink takes the edge off. You’re back in it." },
  "cool-low": { name: "Social pariah", short: "Pariah", enter: "You’re a SOCIAL PARIAH.", leave: "Someone laughs at your joke. You’re back in the room." },
  "cool-high": { name: "Insufferably cool", short: "Too cool", enter: "You’re INSUFFERABLY COOL.", leave: "You do something dorky. People like you again." },
  "anxiety-low": { name: "Invincible", short: "Invincible", enter: "You feel INVINCIBLE.", leave: "A flicker of caution. Probably for the best." },
  "anxiety-high": { name: "Spiralling", short: "Spiralling", enter: "You’re SPIRALLING.", leave: "You breathe. The spiral slows." },
  "dignity-low": { name: "Shameless", short: "Shameless", enter: "You’re SHAMELESS.", leave: "Some shame returns. It’s a relief, honestly." },
  "dignity-high": { name: "Uptight", short: "Uptight", enter: "You’re UPTIGHT.", leave: "You loosen up. Someone hands you a drink." },
};

export const stateKey = (stat: StatKey, end: "low" | "high"): StateKey => `${stat}-${end}`;
