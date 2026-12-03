import type { Ending } from "./engine";
import type { ArtSpec, SpecialEnd, StatKey } from "./types";
import { STATE_INFO, stateKey } from "./states";

export interface Obit {
  /** name of the fail state */
  state: string;
  headline: string;
  cause: string;
  body: string;
  survivedBy: string;
  art: ArtSpec;
}

interface Template {
  state: string;
  headline: string;
  art: ArtSpec;
  body: (time: string, has: (flag: string) => boolean) => string;
}

const STAT_NAME: Record<StatKey, string> = {
  sobriety: "Sobriety",
  cool: "Coolness",
  anxiety: "Anxiety",
  dignity: "Dignity",
};

const OBITS: Record<`${StatKey}-${"low" | "high"}`, Template> = {
  "sobriety-low": {
    state: "Blackout",
    headline: "Found face-down in the host’s fern",
    art: { s: "fern" },
    body: (t, has) =>
      `At ${t}, you announced you were going to “rest your eyes for one second” and lay down in the host’s fern. You did not get back up. ${
        has("gerald") ? "Gerald, 11, is expected to make a full recovery." : "The fern is expected to make a full recovery."
      } Someone put a blanket over you, then took a photo.`,
  },
  "sobriety-high": {
    state: "Painfully Sober",
    headline: "Saw the party as it really was",
    art: { s: "phone", v: "surge" },
    body: (t) =>
      `At ${t}, sobriety arrived without warning. In the sudden clarity it emerged that everyone was shouting, the playlist was one song, and you had spent twenty minutes nodding at a man describing his commute. An Uber was ordered quietly. It was a Prius. Nobody was told.`,
  },
  "cool-low": {
    state: "Social Exile",
    headline: "Cleared a room with a podcast recommendation",
    art: { s: "mic", tone: "plum" },
    body: (t, has) =>
      `At ${t}, you were heard saying “no, but you’d actually like this one” to a stranger pinned against the fridge. The room emptied in under a minute. You finished describing episode forty-one to a bowl of dip, which did not interrupt.${
        has("podcast") ? " Desmond says you’re welcome back on the show any time." : ""
      }`,
  },
  "cool-high": {
    state: "Too Cool for This",
    headline: "Left without saying goodbye to anyone",
    art: { s: "door", tone: "night" },
    body: (t) =>
      `At ${t}, you peaked. Witnesses say you looked around the room, said “yeah” to nobody, and were simply gone — off to somewhere “more exclusive,” which turned out to be a closed bar and then your own kitchen. No goodbyes were issued. People will ask about you for weeks, which was the idea.`,
  },
  "anxiety-low": {
    state: "Delusional Overconfidence",
    headline: "Attempted a backflip off the kitchen island",
    art: { s: "speaker" },
    body: (t) =>
      `At ${t}, free of every inhibition, you seized the aux cord, said “watch this,” and climbed onto the kitchen island. The backflip was, by all accounts, mostly a fall. The song you put on was also judged harshly. You remain certain it went well.`,
  },
  "anxiety-high": {
    state: "Full Meltdown",
    headline: "Moved into the downstairs bathroom",
    art: { s: "queue" },
    body: (t) =>
      `At ${t}, you locked yourself in the downstairs bathroom to “take a minute.” The minute lasted until morning. Those in line report hearing the tap run and a voice saying “you’re fine, everyone likes you” with decreasing conviction. You emerged at dawn knowing the back of a shampoo bottle by heart.`,
  },
  "dignity-low": {
    state: "Total Shame",
    headline: "Fled the premises and can never go back",
    art: { s: "moon" },
    body: (t) =>
      `At ${t}, an incident occurred. Everyone present has agreed never to describe it, and to describe it constantly. You left through the garden at a brisk walk that became a run. It will be brought up at weddings, including, eventually, your own.`,
  },
  "dignity-high": {
    state: "Terminal Uptightness",
    headline: "Scolded a stranger about coasters, then left",
    art: { s: "glass", v: "coaster", tone: "cobalt" },
    body: (t) =>
      `At ${t}, you slid a coaster under a stranger’s drink and said “we’re not animals.” You then explained what water rings do to oak, at length, to a man who rents. You thanked the host twice and left by the front door. You were in bed with a glass of water shortly after.`,
  },
};

const SPECIAL: Record<SpecialEnd, Template & { cause: string }> = {
  bath: {
    state: "Out for the Count",
    headline: "Found asleep in the bath, fully clothed, holding a rubber duck",
    cause: "Went upstairs for a lie-down",
    art: { s: "bath", tone: "sky" },
    body: (t) =>
      `At ${t}, you went upstairs “for a minute” and climbed into the empty bath, fully clothed. You were found there at nine the next morning by Dana, who needed a shower, holding a rubber duck you had apparently been talking to. You described it later as the best sleep of your life.`,
  },
  dj: {
    state: "Resident DJ",
    headline: "Took over the decks and never gave them back",
    cause: "Seized the laptop",
    art: { s: "speaker", tone: "plum" },
    body: (t, has) =>
      `At ${t}, the DJ went to the loo and you stepped up to the laptop. You did not step down again. The set ran until the neighbours’ alarms went off${
        has("karaoke") ? ", with a reprise of your karaoke final by popular demand" : ""
      }. The DJ came back, watched for a minute, nodded, and went home. You have been asked to do a wedding.`,
  },
  home: {
    state: "A Person of Your Word",
    headline: "Left the party at eleven, exactly as promised",
    cause: "Went home on purpose",
    art: { s: "door", tone: "night" },
    body: (t) =>
      `At ${t}, in an act witnesses are still struggling to process, you said you would be home by eleven and then went home by eleven. You thanked the host, found your coat on the first try and slept for nine hours. The party continued without you, and by most accounts was worse.`,
  },
  dawn: {
    state: "Last One Standing",
    headline: "Walked home into the sunrise, undefeated",
    cause: "Outlasted the party",
    art: { s: "sunrise", tone: "tang" },
    body: (t, has) =>
      `${
        has("lateleave")
          ? `At ${t}, long after the sun came up and some time after the fry-up, you finally thanked the host and walked home in broad daylight, past people out buying newspapers.`
          : `At ${t}, with the host asleep and the birds in full voice, you stepped out of the front door as the last guest standing. You walked home slowly, blinking at the daylight like something newly hatched.`
      }${
        has("blessed") ? " An animal, somewhere, approved." : ""
      } Nobody will ever know how you did it, least of all you.`,
  },
};

/** Things you set in motion tonight and left behind. Later choices are listed first. */
const LEGACY: [flag: string, text: string][] = [
  ["jessstay", "Jess, now possibly not moving to Melbourne"],
  ["neighbourin", "a neighbour who is a surprisingly good DJ"],
  ["marcowine", "half a bottle of Marco’s very good wine"],
  ["karaoke", "a karaoke score that will be talked about"],
  ["canalboat", "a canal boat memory that may not be real"],
  ["firewood", "a birthday bag of firewood"],
  ["jessstuff", "a lamp, a blender and a guitar"],
  ["lamp", "31 photos of a lamp"],
  ["marco", "Marco, who hugged you"],
  ["blessed", "a household animal that is, it turns out, divine"],
  ["defied", "a prophecy, unfulfilled"],
  ["sam", "a new number, saved as “Sam Party”"],
  ["gifted", "a bottle opener, regifted to Dana’s mum"],
  ["clive", "Clive, waiting"],
  ["goose", "a photo of a goose, now your wallpaper"],
  ["fridgekeys", "a set of keys that smell of Dana’s lunch"],
  ["rival", "Marcus, who won"],
  ["magnets", "a sentence on the fridge"],
  ["satsuma", "a satsuma, hanging on the tree"],
  ["crown", "a paper crown, still on"],
  ["kevin", "Kevin, who has forgiven nobody"],
  ["louise", "a cheese shop that does not exist"],
  ["dave", "several people who know you only as Dave"],
  ["freezer", "a phone in the freezer"],
  ["texted", "one “hey.”, delivered"],
  ["ottoman", "an ottoman, eight inches to the left"],
  ["coatlost", "a coat that belongs to a stranger now"],
  ["coatbed", "a coat, somewhere under a sleeping man"],
  ["podcast", "a podcast episode with one listen"],
  ["kyle", "Kyle, your shot buddy"],
  ["shelf", "a full drink on a bookshelf"],
  ["hummus", "a seventh hummus, unopened"],
  ["gerald", "Gerald (fern, 11)"],
];

function survivedBy(flags: string[]): string {
  const items = LEGACY.filter(([flag]) => flags.includes(flag))
    .filter(([flag]) => !(flag === "coatbed" && flags.includes("coatlost")))
    .map(([, text]) => text)
    .slice(0, 3);
  for (const filler of ["half a drink", "a phone at 4%"]) if (items.length < 2) items.push(filler);
  return items.length === 2 ? items.join(" and ") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export function buildObit(ending: Ending, time: string): Obit {
  const has = (flag: string) => ending.flags.includes(flag);
  if (ending.special || !ending.stat || !ending.end) {
    const sp = SPECIAL[ending.special ?? "home"];
    return {
      state: sp.state,
      headline: sp.headline,
      cause: sp.cause,
      body: sp.body(time, has),
      survivedBy: survivedBy(ending.flags),
      art: sp.art,
    };
  }
  const t = OBITS[`${ending.stat}-${ending.end}`];
  return {
    state: t.state,
    headline: t.headline,
    cause:
      ending.how === "double" && ending.also
        ? `${STATE_INFO[stateKey(ending.stat, ending.end)].name} and ${STATE_INFO[ending.also.key].name.toLowerCase()} at once`
        : ending.how === "lingered"
          ? `${STATE_INFO[stateKey(ending.stat, ending.end)].name} for too long`
          : `${STAT_NAME[ending.stat]} hit ${ending.end === "low" ? "0%" : "100%"}`,
    body: t.body(time, has),
    survivedBy: survivedBy(ending.flags),
    art: t.art,
  };
}

/** Both ends of every meter, for the HUD and the how-to-play legend. */
export const ENDS: Record<StatKey, { label: string; low: string; high: string }> = {
  sobriety: { label: "Sobriety", low: "Blackout", high: "Painfully sober" },
  cool: { label: "Coolness", low: "Social exile", high: "Too cool for this" },
  anxiety: { label: "Anxiety", low: "Delusional", high: "Full meltdown" },
  dignity: { label: "Dignity", low: "Total shame", high: "Terminally uptight" },
};
