export type StatKey = "sobriety" | "cool" | "anxiety" | "dignity";
export const STATS: StatKey[] = ["sobriety", "cool", "anxiety", "dignity"];

/** Stat changes a choice applies (before late-night scaling). */
export type Fx = Partial<Record<StatKey, number>>;

export type Phase = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** Seasonal party themes. A themed party mixes its own cards into the deck. */
export type ThemeKey = "xmas" | "nye" | "birthday" | "housewarming" | "leaving" | "engagement";

/** Endings you choose rather than fall into. */
export type SpecialEnd = "home" | "dawn" | "bath" | "dj";
export type Side = "left" | "right";

export type Tone =
  | "tang"
  | "must"
  | "teal"
  | "cobalt"
  | "plum"
  | "rose"
  | "moss"
  | "sand"
  | "sky"
  | "brick"
  | "night"
  | "mint";

export type Mood = "smile" | "grin" | "flat" | "o" | "frown" | "smirk" | "cry";
export type Brows = "up" | "angry" | "worried";
export type Prop =
  | "shot"
  | "cup"
  | "pool"
  | "wine"
  | "mic"
  | "phone"
  | "bottle"
  | "wave"
  | "guitar"
  | "vest"
  | "gown";

export type PersonKey =
  | "dana"
  | "gareth"
  | "kyle"
  | "desmond"
  | "priya"
  | "beth"
  | "pool"
  | "asker"
  | "vest"
  | "waver"
  | "josh"
  | "neighbor"
  | "divorce"
  | "topper"
  | "blanket"
  | "founder"
  | "dj"
  | "hugger"
  | "nice"
  | "coatq"
  | "cheese"
  | "marcus"
  | "sam"
  | "mum"
  | "leon"
  | "jess"
  | "marco"
  | "bev"
  | "kyle_f"
  | "gareth_f"
  | "desmond_f"
  | "marcus_f"
  | "bev_m"
  | "vest_f"
  | "founder_f"
  | "sam_m"
  | "hot_f"
  | "hot_m";

export type SceneKey =
  | "door"
  | "bowls"
  | "fern"
  | "bottles"
  | "sock"
  | "cheese"
  | "phone"
  | "crowd"
  | "speaker"
  | "queue"
  | "fridge"
  | "punch"
  | "moon"
  | "duo"
  | "plates"
  | "mic"
  | "pizza"
  | "cups"
  | "rug"
  | "shots"
  | "mirror"
  | "cat"
  | "brain"
  | "can"
  | "couch"
  | "sunrise"
  | "toaster"
  | "glass"
  | "coats"
  | "soap"
  | "tree"
  | "dog"
  | "cracker"
  | "cake"
  | "balloons"
  | "boxes"
  | "ring"
  | "countdown"
  | "card"
  | "dark"
  | "bath";

export type ArtSpec =
  | { p: PersonKey; mood?: Mood; brows?: Brows; prop?: Prop; tone?: Tone }
  | { s: SceneKey; v?: string; tone?: Tone };

/** What sort of card this is. Drives the colour-coded tag above the prompt. */
export type Kind = "host" | "guest" | "scene" | "phone" | "brain" | "oracle" | "save";

export interface Followup {
  /** id of an arc card to schedule */
  id: string;
  /** how many other cards to wait first: [min, max] */
  wait: [number, number];
}

export interface Choice {
  label: string;
  fx: Fx;
  /** follow-up cards this choice sets in motion */
  then?: Followup[];
  /** remembered for callbacks and the obituary */
  flag?: string;
  /** walk out on purpose: ends the run with a special obituary */
  end?: SpecialEnd;
  /** a second chance: snaps the card's state meter back to safe ground */
  save?: boolean;
}

/** When a card is allowed to show up. Cards with a condition jump the queue once it's true. */
export interface Cond {
  stat?: StatKey;
  below?: number;
  above?: number;
  minMinutes?: number;
  maxMinutes?: number;
  flag?: string;
  /** only while in this state, e.g. "sobriety-low" (Wasted) */
  state?: string;
}

export interface Card {
  id: string;
  /** phase pool, "any" for evergreen cards, "arc" for cards only reachable as a follow-up */
  pool: Phase | "any" | "arc";
  /** arc cards can hold off until the party reaches this phase */
  minPhase?: Phase;
  /** opens a multi-card arc, so it is weighted to show up more often */
  starter?: boolean;
  /** only in parties with this theme */
  theme?: ThemeKey;
  /** never in parties with these themes (it would contradict them) */
  notIn?: ThemeKey[];
  /** only when this is true; weighted up while it is */
  when?: Cond;
  /** draw weight override */
  weight?: number;
  /** this copy has its two choices swapped sides (set at draw time) */
  mirrored?: boolean;
  /** a save card for this state (StateKey); only offered on its last card */
  saveFor?: string;
  /** only for players who picked one of these */
  forYou?: ("her" | "him" | "them")[];
  who: string;
  kind: Kind;
  /** overrides the default tag text for the kind */
  tag?: string;
  art: ArtSpec;
  text: string;
  left: Choice;
  right: Choice;
}
