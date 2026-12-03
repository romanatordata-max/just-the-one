import type { ArtSpec, Card, Fx, Followup, Mood, Brows, PersonKey, Prop, SceneKey, Tone } from "./types";

/** f(sobriety, coolness, anxiety, dignity) */
const f = (s: number, c: number, a: number, d: number): Fx => {
  const fx: Fx = {};
  if (s) fx.sobriety = s;
  if (c) fx.cool = c;
  if (a) fx.anxiety = a;
  if (d) fx.dignity = d;
  return fx;
};
const P = (p: PersonKey, o: { mood?: Mood; brows?: Brows; prop?: Prop } = {}): ArtSpec => ({ p, ...o });
const S = (s: SceneKey, v?: string, tone?: Tone): ArtSpec => ({ s, v, tone });
const then = (id: string, min: number, max: number): Followup => ({ id, wait: [min, max] });

export const DECK: Card[] = [
  /* ───────────── 9 PM · POLITE WARMUP ───────────── */
  {
    id: "arrive", pool: 0, when: { maxMinutes: 30 }, who: "The doorstep", kind: "scene", art: S("door"),
    text: "You’re the third person here. The other two are the host’s parents.",
    left: { label: "Offer to help set up", fx: f(3, -5, 3, 8) },
    right: { label: "Make yourself a strong one", fx: f(-17, 0, -12, -4) },
  },
  {
    id: "name", pool: 0, starter: true, who: "A man, apparently", kind: "guest", art: P("gareth"),
    text: "A man greets you with a hug and your full name. You have never seen him before in your life.",
    left: { label: "Ask his name", fx: f(0, -7, 4, 6), then: [then("gareth_tells", 2, 4)] },
    right: { label: "“Heyyy… buddy.”", fx: f(0, 7, 5, -4), then: [then("gareth_intro", 2, 4)] },
  },
  {
    id: "hummus", pool: 0, starter: true, who: "The snack table", kind: "scene", art: S("bowls"),
    text: "You brought hummus. On the counter: six other hummuses, lined up like suspects.",
    left: { label: "Add it to the lineup", fx: f(0, -7, -6, 6), flag: "hummus", then: [then("marcus_hummus", 2, 4)] },
    right: { label: "Hide it. Stand by the fancy cheese.", fx: f(0, 10, 4, -8), then: [then("cheese_owner", 2, 4)] },
  },
  {
    id: "coat", pool: 0, starter: true, who: "Dana", kind: "host", art: P("dana"),
    text: "“Coats go on the bed!” Dana points down a hallway at a bedroom you will never find again.",
    left: { label: "Surrender the coat", fx: f(0, 6, 4, 0), flag: "coatbed", then: [then("coat_pile", 7, 11)] },
    right: { label: "Keep it on. You run cold.", fx: f(0, -7, -7, 6), then: [then("coat_leaving", 3, 5)] },
  },
  {
    id: "fern", pool: 0, starter: true, who: "Gerald", kind: "scene", tag: "Fern", art: S("fern"),
    text: "Dana introduces you to her fern. “This is Gerald. He’s eleven.” She is waiting for you to say something.",
    left: { label: "“Looking well, Gerald.”", fx: f(0, 7, -6, -8), flag: "gerald", then: [then("gerald_drink", 6, 10)] },
    right: { label: "Nod at the fern", fx: f(0, -5, 3, 5), flag: "gerald", then: [then("gerald_drink", 6, 10)] },
  },
  {
    id: "beth", pool: 0, who: "Beth from work", kind: "guest", art: P("beth"),
    text: "Beth from work is here. She opens with: “So. Busy lately?”",
    left: { label: "“Honestly? Slammed.”", fx: f(3, -7, 3, 8) },
    right: { label: "“Let’s not. What are you drinking?”", fx: f(-14, 7, -6, -4) },
  },
  {
    id: "wine", pool: 0, who: "The drinks table", kind: "scene", art: S("bottles"),
    text: "You brought a six-pound wine. It’s now sitting next to a bottle with a wax seal and a little booklet.",
    left: { label: "Stand by your wine", fx: f(-8, -5, 0, 8) },
    right: { label: "Open the fancy one “by accident”", fx: f(-17, 10, 3, -10) },
  },
  {
    id: "sock", pool: 0, who: "The hallway", kind: "scene", art: S("sock"),
    text: "It’s a shoes-off house. You are wearing the socks with the hole.",
    left: { label: "Own it. Toe out.", fx: f(0, 10, -9, -10) },
    right: { label: "Curl the toe under all night", fx: f(0, -4, 7, 5) },
  },
  {
    id: "tour", pool: 0, who: "Dana", kind: "host", art: P("dana", { mood: "smile" }),
    text: "Dana offers a tour of the house. “It’s mostly just rooms,” she says, already walking.",
    left: { label: "Take the tour", fx: f(3, -5, -6, 8) },
    right: { label: "“I’ll guard the snacks.”", fx: f(3, 5, -9, -6) },
  },
  {
    id: "pooldrink", pool: 0, who: "A stranger", kind: "guest", art: P("pool"),
    text: "A stranger hands you a drink he made himself. It’s the colour of a swimming pool.",
    left: { label: "Drink the pool", fx: f(-21, 7, -7, -5) },
    right: { label: "“Just water for now.”", fx: f(5, -7, 0, 6) },
  },
  {
    id: "job", pool: 0, who: "A friendly woman", kind: "guest", art: P("asker"),
    text: "A woman asks what you do. You’ve had this job for four years and suddenly cannot explain it.",
    left: { label: "Say “consulting” and nothing else", fx: f(0, 10, 5, 4) },
    right: { label: "Explain it for six minutes", fx: f(3, -11, -9, 5) },
  },
  {
    id: "board", pool: 0, who: "The charcuterie", kind: "scene", art: S("cheese"),
    text: "The charcuterie board is untouched. Everyone is circling it. Nobody wants to be first.",
    left: { label: "Break the seal", fx: f(3, 12, 3, -6) },
    right: { label: "Circle with the others", fx: f(0, -5, 5, 4) },
  },
  {
    id: "photo", pool: 0, who: "Somebody’s phone", kind: "scene", art: S("phone", "camera"),
    text: "Someone wants a group photo “before it gets messy.” The phone is handed to you.",
    left: { label: "Take the photo", fx: f(0, -7, -7, 6) },
    right: { label: "Hand it off. Get in the middle.", fx: f(0, 10, 4, -4) },
  },

  /* ───────────── 11 PM · KITCHEN BOTTLENECK ───────────── */
  {
    id: "kitchen", pool: 1, who: "The kitchen", kind: "scene", art: S("crowd"),
    text: "Forty people are in the kitchen. The living room, which has seats, contains one man and a lamp.",
    left: { label: "Stay in the crush", fx: f(-8, 10, 7, 0) },
    right: { label: "Join the lamp man", fx: f(3, -9, -14, 5) },
  },
  {
    id: "kyle", pool: 1, starter: true, who: "Kyle", kind: "guest", art: P("kyle"),
    text: "A man named Kyle is lining up shots on a cutting board. “You in?” He has already poured yours.",
    left: { label: "“I’m in.”", fx: f(-20, 12, -6, -6), flag: "kyle", then: [then("kyle_buddy", 3, 5)] },
    right: { label: "“I’m pacing myself.”", fx: f(4, -9, 0, 8), then: [then("kyle_chant", 2, 4)] },
  },
  {
    id: "aux", pool: 1, starter: true, who: "The speaker", kind: "scene", art: S("speaker"),
    text: "The host’s phone sits unlocked by the speaker. The playlist is called “chill vibes 4.” It is neither.",
    left: { label: "Queue one song. Just one.", fx: f(0, 7, 5, -5), then: [then("song_plays", 2, 3)] },
    right: { label: "Leave it. Not your party.", fx: f(0, -7, -6, 8) },
  },
  {
    id: "queue", pool: 1, starter: true, who: "The bathroom line", kind: "scene", art: S("queue"),
    text: "The bathroom line is five deep. A sign on the stairs reads “UPSTAIRS IS CLOSED :)”",
    left: { label: "Wait like a citizen", fx: f(3, 0, 7, 8) },
    right: { label: "Upstairs is a state of mind", fx: f(0, 6, -12, -10), then: [then("shell_soap", 1, 2)] },
  },
  {
    id: "desmond", pool: 1, starter: true, who: "Desmond", kind: "guest", art: P("desmond", { prop: "phone" }),
    text: "Desmond has a podcast. It’s about other podcasts. He’s reaching for his phone to show you.",
    left: { label: "Ask a follow-up question", fx: f(0, -9, -6, 6), flag: "desmond", then: [then("desmond_guest", 2, 4)] },
    right: { label: "“Bathroom. Sorry. Emergency.”", fx: f(0, 7, 4, -6) },
  },
  {
    id: "fridge", pool: 1, who: "The fridge", kind: "scene", art: S("fridge"),
    text: "You’re blocking the fridge. You’ve been blocking it for ten minutes. A line has formed behind your shoulder.",
    left: { label: "Become the fridge guy. Hand out beers.", fx: f(-8, 14, -6, -5) },
    right: { label: "Apologise and relocate", fx: f(0, -7, 4, 6) },
  },
  {
    id: "ice", pool: 1, who: "Dana", kind: "host", art: P("dana", { mood: "o", brows: "worried" }),
    text: "“We’re out of ice.” Dana says it to the room, but she’s looking at you.",
    left: { label: "Volunteer for the ice run", fx: f(8, -5, -12, 10) },
    right: { label: "“Kyle has a car.”", fx: f(-6, 7, 3, -8) },
  },
  {
    id: "punch", pool: 1, who: "The punch bowl", kind: "scene", art: S("punch"),
    text: "There’s a punch bowl. Nobody will say who made it. A gummy bear floats in it, slowly losing its shape.",
    left: { label: "Ladle up", fx: f(-22, 0, -12, -5) },
    right: { label: "Stick to tap water", fx: f(7, -7, 0, 5) },
  },
  {
    id: "vest", pool: 1, who: "A man in a vest", kind: "guest", art: P("vest"),
    text: "A man in a vest is pitching you his business idea. It’s a restaurant. He has explained what a restaurant is.",
    left: { label: "“Have you considered a second location?”", fx: f(0, 10, -7, -6) },
    right: { label: "Nod until it ends", fx: f(0, -5, 5, 5) },
  },
  {
    id: "balcony", pool: 1, who: "The balcony", kind: "scene", art: S("moon"),
    text: "Everyone interesting is out on the balcony. You don’t smoke. It’s four degrees out there.",
    left: { label: "Go out “for the air”", fx: f(-6, 12, -12, -5) },
    right: { label: "Stay in with the snacks", fx: f(3, -7, 3, 6) },
  },
  {
    id: "tomtam", pool: 1, who: "Tom & Tam", kind: "guest", tag: "Guests", art: S("duo"),
    text: "A couple is having a very quiet fight next to the crisps. They need you to leave. You need the crisps.",
    left: { label: "Reach through the fight", fx: f(3, 5, 4, -8) },
    right: { label: "Abandon the crisps", fx: f(0, -5, -6, 6) },
  },
  {
    id: "exfriend", pool: 1, who: "Your ex’s best friend", kind: "guest", art: P("waver"),
    text: "Your ex’s best friend just walked in. They’ve seen you. They’re doing the little wave.",
    left: { label: "Wave back. Go over.", fx: f(0, 5, 8, 8) },
    right: { label: "Become fascinated by the spice rack", fx: f(0, -7, 3, -6) },
  },
  {
    id: "dishwasher", pool: 1, who: "The dishwasher", kind: "scene", art: S("plates"),
    text: "You find yourself loading the dishwasher. Nobody asked. It isn’t even your house.",
    left: { label: "Finish the rack", fx: f(3, -9, -12, 10) },
    right: { label: "Walk away mid-rack", fx: f(0, 6, 3, -5) },
  },

  /* ───────────── 1 AM · CHAOTIC PEAK ───────────── */
  {
    id: "text", pool: 2, starter: true, who: "Your phone", kind: "phone", art: S("phone", "hey"),
    text: "You’ve drafted a text to your ex. It says “hey.” It took twenty minutes and three drafts.",
    left: { label: "Send it", fx: f(0, -4, 10, -8), flag: "texted", then: [then("three_dots", 1, 2)] },
    right: { label: "Delete it. Delete the contact.", fx: f(3, 0, -9, 10) },
  },
  {
    id: "karaoke", pool: 2, who: "A microphone", kind: "scene", art: S("mic"),
    text: "Someone found a karaoke microphone. It isn’t connected to anything. It’s being passed to you.",
    left: { label: "Sing anyway", fx: f(-5, 12, -14, -12) },
    right: { label: "Pass it on like it’s hot", fx: f(0, -7, 3, 6) },
  },
  {
    id: "guitar", pool: 2, who: "A man with a guitar", kind: "guest", art: P("josh"),
    text: "A man has found a guitar. He’s tuning it. Nobody has stopped him and time is running out.",
    left: { label: "Stop him. Gently. Firmly.", fx: f(0, 12, 7, 5) },
    right: { label: "Sing harmony", fx: f(-6, -4, -14, -12) },
  },
  {
    id: "dance", pool: 2, who: "The living room", kind: "scene", art: S("crowd", undefined, "plum"),
    text: "The living room is a dance floor now. There are four people on it and one of them is very good.",
    left: { label: "Dance near the good one", fx: f(-5, 10, 4, -8) },
    right: { label: "Hold up the wall", fx: f(0, -9, 3, 6) },
  },
  {
    id: "neighbor", pool: 2, who: "The neighbour", kind: "guest", tag: "Not a guest", art: P("neighbor"),
    text: "A neighbour is at the door in a dressing gown. You are, for some reason, the one who answered.",
    left: { label: "Apologise on behalf of everyone", fx: f(3, -7, 4, 12) },
    right: { label: "Invite him in", fx: f(-8, 14, 0, -6) },
  },
  {
    id: "pizza", pool: 2, who: "The doorbell", kind: "scene", art: S("pizza"),
    text: "Someone ordered pizza an hour ago and forgot. You’re the only one who heard the doorbell.",
    left: { label: "Carry it in like a hero", fx: f(5, 17, -6, 0) },
    right: { label: "Eat two slices on the porch first", fx: f(8, 0, -12, -10) },
  },
  {
    id: "pong", pool: 2, who: "A door, repurposed", kind: "scene", art: S("cups"),
    text: "A beer pong table has been built out of a door. The door used to be on something.",
    left: { label: "Call next game", fx: f(-20, 10, 0, -5) },
    right: { label: "Ask which room lost its door", fx: f(0, -7, 3, 8) },
  },
  {
    id: "divorce", pool: 2, who: "A woman you just met", kind: "guest", art: P("divorce"),
    text: "A woman you met an hour ago is telling you about her divorce. You’re both holding the same bag of crisps.",
    left: { label: "Share something real back", fx: f(-7, 0, -17, -8) },
    right: { label: "“That’s so valid.” Take the crisps.", fx: f(4, -7, 4, 0) },
  },
  {
    id: "spill", pool: 2, starter: true, who: "The rug", kind: "scene", art: S("rug"),
    text: "You’ve spilled red wine on a white rug. So far, only you and the rug know.",
    left: { label: "Confess to Dana", fx: f(0, -7, 7, 10) },
    right: { label: "Move the ottoman eight inches", fx: f(0, 5, 4, -12), flag: "ottoman", then: [then("rug_found", 3, 6)] },
  },
  {
    id: "shots2", pool: 2, who: "The kitchen", kind: "scene", art: S("shots"),
    text: "Someone yells “SHOTS” and the kitchen answers “SHOTS,” like a congregation.",
    left: { label: "Join the congregation", fx: f(-22, 10, -9, 0) },
    right: { label: "Hold a lime and pretend", fx: f(3, -4, 3, -6) },
  },
  {
    id: "mirror", pool: 2, who: "The bathroom mirror", kind: "brain", art: S("mirror"),
    text: "Bathroom mirror. Harsh light. You give yourself a little pep talk and it doesn’t land.",
    left: { label: "Splash water. Reset.", fx: f(7, -4, -12, 0) },
    right: { label: "Finger-guns at the mirror", fx: f(0, 7, -17, -8) },
  },
  {
    id: "cat", pool: 2, who: "Kevin", kind: "scene", tag: "Cat", art: S("cat"),
    text: "The host’s cat, Kevin, has chosen your lap. You’ve wanted to stand up for fifteen minutes.",
    left: { label: "Stay. Kevin has spoken.", fx: f(4, -7, -17, 0) },
    right: { label: "Evict Kevin", fx: f(0, 5, 5, -6), then: [then("kevin_gone", 2, 4)] },
  },
  {
    id: "topper", pool: 2, who: "A better storyteller", kind: "guest", art: P("topper"),
    text: "You’re mid-story. Someone tops it with a better one. About the same airport.",
    left: { label: "Laugh. Concede.", fx: f(0, -9, 0, 8) },
    right: { label: "Add details that didn’t happen", fx: f(0, 12, 4, -10) },
  },

  /* ───────────── 3 AM · GREMLIN HOURS ───────────── */
  {
    id: "floor", pool: 3, who: "The kitchen floor", kind: "scene", art: S("cheese", undefined, "night"),
    text: "Six people are sitting on the kitchen floor eating shredded cheese from the bag. They make room for you.",
    left: { label: "Sit. Accept cheese.", fx: f(4, 0, -14, -10) },
    right: { label: "Stand over them, judging", fx: f(0, -7, 3, 12) },
  },
  {
    id: "surge", pool: 3, who: "Your phone", kind: "phone", art: S("phone", "surge"),
    text: "Rides home are surging at 3.4×. Your thumb hovers over the button.",
    left: { label: "Check again after one more drink", fx: f(-11, 5, 5, 0) },
    right: { label: "Start planning a walking route", fx: f(7, -5, 4, 6) },
  },
  {
    id: "escalator", pool: 3, who: "A man in a blanket", kind: "guest", art: P("blanket"),
    text: "A man wearing a blanket asks whether you’ve ever really thought about escalators.",
    left: { label: "Think about escalators", fx: f(0, -4, -12, -8) },
    right: { label: "“Not tonight.”", fx: f(0, 5, 4, 8) },
  },
  {
    id: "lunch", pool: 3, who: "The fridge", kind: "scene", art: S("fridge", "lunch", "night"),
    text: "You’re alone with the fridge. Inside, a labelled container: “DANA’S LUNCH — MONDAY.”",
    left: { label: "Eat Monday", fx: f(7, 0, 4, -14) },
    right: { label: "Close the fridge. Walk away.", fx: f(0, -4, 3, 8) },
  },
  {
    id: "toast", pool: 3, who: "Your brain", kind: "brain", art: S("brain", "ahem"),
    text: "You feel a toast coming on. Nobody asked. You’re already tapping a glass with a fork.",
    left: { label: "Give the toast", fx: f(-6, 12, -14, -12) },
    right: { label: "Pretend you were checking the glass", fx: f(0, -5, 7, -4) },
  },
  {
    id: "binbag", pool: 3, who: "Dana", kind: "host", art: P("dana", { mood: "flat", brows: "worried" }),
    text: "Dana is yawning with her whole body. “You guys can totally stay,” she says, holding a bin bag.",
    left: { label: "Take the hint. Take a bin bag.", fx: f(4, -7, 0, 12) },
    right: { label: "“One more song!”", fx: f(-8, 7, 0, -10) },
  },
  {
    id: "afterparty", pool: 3, who: "Priya", kind: "guest", art: P("priya"),
    text: "Priya knows “a place” that’s still open. She won’t say what kind of place.",
    left: { label: "Get the address", fx: f(-8, 17, 5, 0) },
    right: { label: "Stay loyal to this couch", fx: f(0, -9, -9, 4) },
  },
  {
    id: "business", pool: 3, who: "Your new business partner", kind: "guest", art: P("founder"),
    text: "You and a stranger have agreed to start a business together. He’s writing its name on your arm.",
    left: { label: "Shake on it", fx: f(-6, 7, -12, -12) },
    right: { label: "Ask about equity", fx: f(0, -7, 4, 10) },
  },
  {
    id: "mango", pool: 3, who: "The last beer", kind: "scene", art: S("can"),
    text: "There’s one beer left. It’s warm, and it’s a flavour. “Mango Haze.”",
    left: { label: "Mango Haze it is", fx: f(-20, 0, -9, -6) },
    right: { label: "Tap water in a mug", fx: f(7, -5, 0, 5) },
  },
  {
    id: "memo", pool: 3, who: "Your phone", kind: "phone", art: S("phone", "memo"),
    text: "You’ve recorded a four-minute voice memo for the group chat. It contains the phrase “and another thing.”",
    left: { label: "Send", fx: f(0, 5, -12, -14) },
    right: { label: "Delete. Mourn it.", fx: f(0, 0, 4, 8) },
  },
  {
    id: "nap", pool: 3, who: "The couch", kind: "brain", art: S("couch"),
    text: "The couch is soft. Your eyes are heavy. “Just resting,” you tell no one.",
    left: { label: "Rest them for one second", fx: f(5, -11, -14, 0) },
    right: { label: "Slap your own face a little", fx: f(0, 6, 5, -6) },
  },
  {
    id: "bird", pool: 3, who: "Outside", kind: "scene", art: S("sunrise"),
    text: "Outside, a bird starts singing. Everyone goes quiet. It feels like being caught.",
    left: { label: "Close the curtains", fx: f(-7, 0, -9, -8) },
    right: { label: "“Well!” Slap your thighs.", fx: f(4, -7, 0, 12) },
  },
  {
    id: "toaster", pool: 3, who: "The toaster", kind: "scene", art: S("toaster"),
    text: "Someone is making toast for the whole party. One slice at a time. There are eleven of you.",
    left: { label: "Wait for toast", fx: f(7, -4, -9, 0) },
    right: { label: "Take over the toaster", fx: f(0, 10, 5, 6) },
  },
  {
    id: "dj", pool: 3, who: "A man with a laptop", kind: "guest", art: P("dj"),
    text: "A man is DJing from a laptop. It’s just YouTube. An ad for car insurance plays at full volume.",
    left: { label: "Dance to the ad", fx: f(-5, 12, -9, -10) },
    right: { label: "Offer to take over", fx: f(0, 7, 7, 4) },
  },
  {
    id: "hostbed", pool: 3, who: "Dana’s bedroom door", kind: "scene", art: S("door", "bed", "night"),
    text: "Dana has gone to bed. At her own party. The party hasn’t noticed.",
    left: { label: "Appoint yourself host", fx: f(0, 12, 7, 8) },
    right: { label: "Turn the music up", fx: f(-7, 7, 0, -10) },
  },

  /* ───────────── ANY TIME ───────────── */
  {
    id: "water", pool: "any", who: "Your brain", kind: "brain", art: S("glass", "water"),
    text: "A responsible voice in your head suggests a glass of water. It sounds like your mother.",
    left: { label: "Drink the water", fx: f(8, -4, 0, 5) },
    right: { label: "Mute her", fx: f(-11, 0, -7, -4) },
  },
  {
    id: "phonecheck", pool: "any", who: "Your phone", kind: "phone", art: S("phone", "blank"),
    text: "You check your phone. No notifications. You check it again, to make sure.",
    left: { label: "Scroll in the corner", fx: f(3, -9, -9, 0) },
    right: { label: "Phone away. Find a human.", fx: f(0, 7, 5, 0) },
  },
  {
    id: "refill", pool: "any", who: "Your glass", kind: "scene", art: S("glass", "hybrid", "plum"),
    text: "Someone tops up your glass without asking. It was a different drink.",
    left: { label: "Drink the hybrid", fx: f(-20, 0, -9, -4) },
    right: { label: "Leave it on a bookshelf", fx: f(3, -4, 0, 5), flag: "shelf" },
  },
  {
    id: "joke", pool: "any", who: "Your brain", kind: "brain", art: S("brain", "ha"),
    text: "You made a joke. Four people heard it. One of them said “ha” out loud, as a word.",
    left: { label: "Explain the joke", fx: f(0, -11, 4, -4) },
    right: { label: "Say it again, louder", fx: f(0, 7, -6, -10) },
  },
  {
    id: "hug", pool: "any", who: "A hugger", kind: "guest", art: P("hugger"),
    text: "Someone goes for a hug. You went for a handshake. You are now holding their ribs.",
    left: { label: "Commit to the rib hold", fx: f(0, 6, -6, -10) },
    right: { label: "Apologise for a full minute", fx: f(0, -7, 7, 4) },
  },
  {
    id: "chips", pool: "any", who: "A bowl of crisps", kind: "scene", art: S("bowls", "chips"),
    text: "A bowl of crisps has appeared at your elbow. You don’t remember starting. The bowl is half gone.",
    left: { label: "Finish the job", fx: f(7, 0, -7, -6) },
    right: { label: "Carry the bowl around, offering", fx: f(0, 10, 3, 5) },
  },
  {
    id: "compliment", pool: "any", who: "A kind stranger", kind: "guest", art: P("nice"),
    text: "Someone compliments your shirt. You hear yourself say where it was on sale, and for how much.",
    left: { label: "Add the discount code", fx: f(0, -7, -6, -5) },
    right: { label: "“Thanks.” Full stop. Hold it.", fx: f(0, 10, 5, 4) },
  },

  /* ───────────── ARC A · The man whose name you don’t know ───────────── */
  {
    id: "gareth_tells", pool: "arc", who: "Gareth", kind: "guest", art: P("gareth", { mood: "flat", brows: "worried" }),
    text: "“It’s Gareth. We’ve met four times. You came to my wedding.”",
    left: { label: "“Of course! Gareth!”", fx: f(0, 5, 5, -6), then: [then("gareth_gossip", 3, 6)] },
    right: { label: "Ask how the wedding was", fx: f(0, -9, -6, -8), then: [then("gareth_gossip", 3, 6)] },
  },
  {
    id: "gareth_intro", pool: "arc", who: "“Buddy”", kind: "guest", art: P("gareth"),
    text: "“Buddy” wants you to meet his wife. “And this is…” He gestures at you, then waits for you to say his name back.",
    left: { label: "“…Dave?”", fx: f(0, 0, 7, -8), then: [then("gareth_dave", 1, 3)] },
    right: { label: "Fake a call from your landlord", fx: f(0, -7, -7, -6), then: [then("gareth_gossip", 3, 6)] },
  },
  {
    id: "gareth_dave", pool: "arc", who: "Gareth", kind: "guest", art: P("gareth", { mood: "smirk" }),
    text: "His name is Gareth. In retaliation, he’s calling you Dave. It has caught on. Someone just shouted “DAVE!” across the room.",
    left: { label: "Answer to Dave", fx: f(-5, 14, -9, -10), flag: "dave" },
    right: { label: "Correct them, one by one", fx: f(0, -11, 5, 8) },
  },
  {
    id: "gareth_gossip", pool: "arc", minPhase: 1, who: "Gareth", kind: "guest", art: P("gareth", { prop: "cup" }),
    text: "Gareth is telling the kitchen how you forgot his name. He’s doing your voice. It’s a good voice.",
    left: { label: "Laugh the loudest", fx: f(-5, 10, 3, -8) },
    right: { label: "Quietly leave the kitchen", fx: f(0, -9, -9, 4) },
  },

  /* ───────────── ARC B · One song ───────────── */
  {
    id: "song_plays", pool: "arc", who: "The speaker", kind: "scene", art: S("speaker", undefined, "rose"),
    text: "Your song comes on. It’s the live version. Nine minutes. The crowd on the recording is louder than the party.",
    left: { label: "Defend it with your whole chest", fx: f(-5, 10, 4, -8) },
    right: { label: "“Who put this on? Priya?”", fx: f(0, 5, 5, -10), then: [then("priya_knows", 2, 4)] },
  },
  {
    id: "priya_knows", pool: "arc", who: "Priya", kind: "guest", art: P("priya", { mood: "flat", brows: "up", prop: "phone" }),
    text: "Priya has found the queue history. She holds up the phone and says nothing. She doesn’t need to.",
    left: { label: "Confess. Get her a drink.", fx: f(-11, -5, 0, 8) },
    right: { label: "“Technology is so weird.”", fx: f(0, 5, 7, -12) },
  },

  /* ───────────── ARC C · “hey.” ───────────── */
  {
    id: "three_dots", pool: "arc", who: "Your phone", kind: "phone", art: S("phone", "dots"),
    text: "Three dots appear. They vanish. They appear. This has been going on for four minutes.",
    left: { label: "Stare until something happens", fx: f(0, -5, 10, 0), then: [then("ex_reply", 1, 2)] },
    right: { label: "Put the phone in the freezer", fx: f(0, 6, -12, -8), flag: "freezer", then: [then("ex_reply", 2, 3)] },
  },
  {
    id: "ex_reply", pool: "arc", who: "Your phone", kind: "phone", art: S("phone", "reply"),
    text: "The reply arrives. It says: “who is this”",
    left: { label: "Tell them who this is", fx: f(0, -4, 5, -12), then: [then("ex_k", 1, 2)] },
    right: { label: "“Sorry, wrong number.”", fx: f(0, -4, -12, 6) },
  },
  {
    id: "ex_k", pool: "arc", who: "Your phone", kind: "phone", art: S("phone", "well"),
    text: "They’ve replied again. “oh. hey. hope ur well.” Followed by a thumbs-up on your original “hey.”",
    left: { label: "Thumbs-up the thumbs-up", fx: f(0, 5, -14, -6) },
    right: { label: "Phone off. Until June.", fx: f(3, 0, -12, 10) },
  },

  /* ───────────── ARC D · The coat ───────────── */
  {
    id: "coat_pile", pool: "arc", minPhase: 2, who: "The coat bed", kind: "scene", art: S("coats"),
    text: "You check on your coat. It’s at the bottom of the pile. On top of the pile, a man is asleep.",
    left: { label: "Pull it out like a tablecloth trick", fx: f(0, 12, 7, -6) },
    right: { label: "It’s his coat now", fx: f(3, 0, -12, -8), flag: "coatlost" },
  },
  {
    id: "coat_leaving", pool: "arc", who: "A concerned guest", kind: "guest", art: P("coatq"),
    text: "“Oh — are you heading out?” It’s the fourth person to ask. You’re still wearing the coat.",
    left: { label: "Finally take it off", fx: f(0, 7, 4, -4) },
    right: { label: "“Just about to.” Stay two more hours.", fx: f(0, -9, -6, 6) },
  },

  /* ───────────── ARC E · The cheese ───────────── */
  {
    id: "cheese_owner", pool: "arc", who: "A cheese enthusiast", kind: "guest", art: P("cheese"),
    text: "“Who brought the cheese? It’s incredible.” The real owner is right there, mouth full, unable to speak.",
    left: { label: "“Guilty.”", fx: f(0, 14, 5, -12), then: [then("cheese_shop", 2, 4)] },
    right: { label: "Point at the owner", fx: f(0, -5, -7, 10) },
  },
  {
    id: "cheese_shop", pool: "arc", who: "A cheese enthusiast", kind: "guest", art: P("cheese", { mood: "smile", prop: "phone" }),
    text: "They want the name of your cheese shop. They’ve opened their notes app. The cursor is blinking.",
    left: { label: "“It’s… Cheese Louise.”", fx: f(0, 10, 5, -10), flag: "louise" },
    right: { label: "Come clean about the hummus", fx: f(0, -11, -12, 12), flag: "hummus" },
  },

  /* ───────────── ARC F · Gerald ───────────── */
  {
    id: "gerald_drink", pool: "arc", minPhase: 2, who: "Gerald", kind: "scene", tag: "Fern", art: S("fern", "gin"),
    text: "Someone is “watering” Gerald with a gin and tonic. Gerald, to his credit, is taking it well.",
    left: { label: "Defend Gerald", fx: f(0, -7, 4, 10) },
    right: { label: "“He’s eleven. He can handle it.”", fx: f(-7, 10, 0, -8) },
  },

  /* ───────────── ARC G · Kyle ───────────── */
  {
    id: "kyle_buddy", pool: "arc", who: "Kyle", kind: "guest", art: P("kyle", { prop: "bottle" }),
    text: "“SHOT BUDDY!” Kyle is back. The bottle has no label. He says a guy at his gym makes it.",
    left: { label: "Honour the bond", fx: f(-22, 10, -9, 0), then: [then("kyle_cry", 4, 7)] },
    right: { label: "Pour it in a plant when he blinks", fx: f(3, -4, 5, -6), then: [then("kyle_cry", 4, 7)] },
  },
  {
    id: "kyle_chant", pool: "arc", who: "Kyle", kind: "guest", art: P("kyle", { mood: "o", brows: "up" }),
    text: "Kyle has told the kitchen you’re “pacing yourself.” It’s a chant now. PA-CING. PA-CING.",
    left: { label: "Break. Take the shot.", fx: f(-22, 12, 0, -6), flag: "kyle" },
    right: { label: "Sip water at them, slowly", fx: f(4, -7, 0, 10) },
  },
  {
    id: "kyle_cry", pool: "arc", minPhase: 2, who: "Kyle", kind: "guest", art: P("kyle", { mood: "cry", brows: "worried", prop: "cup" }),
    text: "Kyle is crying. He says you’re the best friend he’s made “since the gym guy.” He needs you to say it back.",
    left: { label: "“You too, Kyle.”", fx: f(0, -4, -12, -8) },
    right: { label: "Offer a firm handshake", fx: f(0, 5, 5, 8) },
  },

  /* ───────────── ARC H · The podcast ───────────── */
  {
    id: "desmond_guest", pool: "arc", who: "Desmond", kind: "guest", art: P("desmond"),
    text: "Desmond wants you on the podcast. Tonight. He has two lapel mics and a hallway.",
    left: { label: "Go on the podcast", fx: f(0, -9, -9, -8), flag: "podcast", then: [then("desmond_live", 4, 8)] },
    right: { label: "“Send me a calendar invite.”", fx: f(0, 7, 4, 8) },
  },
  {
    id: "desmond_live", pool: "arc", minPhase: 2, who: "Desmond", kind: "guest", art: P("desmond", { mood: "grin", prop: "phone" }),
    text: "The episode is live. It has one listener. It’s Desmond, standing next to you, offering an earbud.",
    left: { label: "Take the earbud", fx: f(0, -11, -12, -4) },
    right: { label: "Leave a one-star review in front of him", fx: f(0, 12, 4, -10) },
  },

  /* ───────────── ARC I · Upstairs ───────────── */
  {
    id: "shell_soap", pool: "arc", who: "The upstairs bathroom", kind: "scene", art: S("soap"),
    text: "The upstairs bathroom has decorative soaps shaped like seashells. You’ve used one. It is now shaped like a soap.",
    left: { label: "Try to sculpt it back", fx: f(0, -4, 7, -8), then: [then("soap_inquiry", 3, 6)] },
    right: { label: "Bury it under the others", fx: f(0, 5, 3, -6), then: [then("soap_inquiry", 3, 6)] },
  },
  {
    id: "soap_inquiry", pool: "arc", who: "Dana", kind: "host", art: P("dana", { mood: "frown", brows: "worried" }),
    text: "“Did somebody use the shell soaps?” Dana asks the room. “Those were my grandmother’s.”",
    left: { label: "Raise your hand", fx: f(0, -9, 5, 12) },
    right: { label: "“Kyle was upstairs.”", fx: f(0, 5, 5, -12) },
  },

  /* ───────────── ARC J · The rug ───────────── */
  {
    id: "rug_found", pool: "arc", who: "Dana", kind: "host", art: P("dana", { mood: "flat", brows: "angry" }),
    text: "Dana has moved the ottoman back. She looks at the stain, then at the room, like a detective in the last ten minutes.",
    left: { label: "Step forward", fx: f(0, -7, 5, 12) },
    right: { label: "Gasp along with everyone", fx: f(0, 5, 7, -12) },
  },

  /* ═════════════ MORE 9 PM / 11 PM ═════════════ */
  {
    id: "sam_laugh", pool: 0, starter: true, who: "Someone across the room", kind: "guest", art: P("sam"),
    text: "Someone across the room laughed at your joke. Properly laughed. Not the “ha” kind.",
    left: { label: "Hold eye contact for one full second", fx: f(0, 10, 7, -4), then: [then("sam_almost", 3, 5)] },
    right: { label: "Look behind you to check", fx: f(0, -7, 4, 4), then: [then("sam_almost", 4, 6)] },
  },
  {
    id: "keys", pool: 1, starter: true, who: "Your keys", kind: "brain", art: S("brain", "keys", "cobalt"),
    text: "You put your keys down somewhere “safe.” You were very clear with yourself about where. That was a while ago.",
    left: { label: "Retrace your steps now", fx: f(3, -7, 7, 6), then: [then("keys_search", 2, 4)] },
    right: { label: "Future you can deal with it", fx: f(-5, 5, -9, -4), flag: "nokeys", then: [then("keys_found", 8, 12)] },
  },
  {
    id: "uber_check", pool: 1, when: { maxMinutes: 170 }, starter: true, who: "Your phone", kind: "phone", art: S("phone", "x1.2"),
    text: "You check ride prices home, “just to know.” 1.2×. Perfectly reasonable. You close the app.",
    left: { label: "Book it for midnight", fx: f(4, -7, -6, 8), then: [then("uber_mid", 3, 5)] },
    right: { label: "Prices only go down", fx: f(-4, 5, -4, 0), flag: "surge", then: [then("uber_mid", 3, 5)] },
  },
  {
    id: "home11", pool: 1, who: "The time", kind: "brain", art: S("door", undefined, "night"),
    when: { minMinutes: 120, maxMinutes: 160 }, weight: 0.8,
    text: "It’s eleven. You told everyone, including yourself, that you’d be home by eleven.",
    left: { label: "Go home. Keep your word.", fx: f(5, -5, -10, 10), end: "home" },
    right: { label: "Text: “running a bit late x”", fx: f(-5, 5, 4, -4) },
  },

  /* ═════════════ MORE 3 AM ═════════════ */
  {
    id: "birthday", pool: 3, notIn: ["birthday"], who: "The kitchen", kind: "scene", art: S("crowd", undefined, "night"),
    text: "Someone has started singing Happy Birthday. It isn’t anybody’s birthday. Everyone has joined in anyway.",
    left: { label: "Sing it to Gerald", fx: f(-4, 10, -9, -8) },
    right: { label: "Ask, gently, whose birthday it is", fx: f(0, -9, 5, 6) },
  },
  {
    id: "oneshoe", pool: 3, who: "Your feet", kind: "brain", art: S("sock", "one"),
    text: "You’re wearing one shoe. It was a shoes-off house. You don’t remember putting on one shoe.",
    left: { label: "Commit. One shoe.", fx: f(0, 10, -9, -10) },
    right: { label: "Organise a search party", fx: f(3, -7, 7, 6) },
  },
  {
    id: "atoms", pool: 3, who: "A man on the stairs", kind: "guest", art: P("blanket", { mood: "smile" }),
    text: "A man on the stairs asks if you ever think about how we’re all just, like, atoms. He has been crying a little.",
    left: { label: "“Constantly.” Sit down.", fx: f(0, -5, -14, -6) },
    right: { label: "“I’m mostly snacks right now.”", fx: f(0, 7, 4, 4) },
  },
  {
    id: "magnets", pool: 3, when: { maxMinutes: 539 }, who: "The fridge", kind: "scene", art: S("fridge", "magnets", "night"),
    text: "You’ve arranged the fridge magnets into a sentence. It’s a strong sentence. Dana will see it in the morning.",
    left: { label: "Leave it as a gift", fx: f(0, 10, -6, -12), flag: "magnets" },
    right: { label: "Scramble it back", fx: f(3, -5, 5, 8) },
  },
  {
    id: "hottake", pool: 3, who: "Your mouth", kind: "brain", art: S("brain", "take"),
    text: "You’ve said your hottest take out loud: “Breakfast is overrated.” The room turns to look at you.",
    left: { label: "Double down. Cite sources.", fx: f(0, 12, 7, -10) },
    right: { label: "“As a joke. Obviously.”", fx: f(0, -9, -5, 6) },
  },
  {
    id: "lastsong", pool: 3, who: "A man with a laptop", kind: "guest", art: P("dj", { mood: "grin" }),
    text: "The DJ announces “one last song.” It’s the fourth last song. Everyone cheers as if it were the first.",
    left: { label: "Request a fifth last song", fx: f(-7, 10, -6, -8) },
    right: { label: "Start stacking chairs", fx: f(4, -7, 0, 10) },
  },
  {
    id: "balconycry", pool: 3, who: "The balcony", kind: "scene", art: S("moon", undefined, "night"),
    text: "Someone is crying on the balcony. It isn’t Kyle. Kyle is out there too, holding their hand.",
    left: { label: "Join the circle", fx: f(0, -4, -12, -6) },
    right: { label: "Bring them both water", fx: f(5, 5, 4, 10) },
  },
  {
    id: "smoke", pool: 3, who: "The smoke alarm", kind: "scene", art: S("toaster", "smoke"),
    text: "The smoke alarm goes off. It’s the toast. Eleven people look at the ceiling and do nothing.",
    left: { label: "Fan it with a pizza box", fx: f(0, 12, 5, 4) },
    right: { label: "Keep eating your toast", fx: f(5, 5, -9, -8) },
  },

  /* ═════════════ 6 AM · DAWN PATROL ═════════════ */
  {
    id: "eggs", pool: 4, who: "The kitchen", kind: "scene", art: S("plates", "eggs"),
    text: "Someone is making scrambled eggs for nine people in one small pan. You’re fourth in line, holding a saucer.",
    left: { label: "Wait for your eggs", fx: f(4, -4, -9, 4) },
    right: { label: "Eat straight from the pan", fx: f(5, 7, -4, -12) },
  },
  {
    id: "firstbus", pool: 4, when: { maxMinutes: 600 }, who: "Your phone", kind: "phone", art: S("phone", "bus"),
    text: "The first bus is in nine minutes. The stop is eleven minutes away. You have one shoe, possibly.",
    left: { label: "Run for it", fx: f(5, -7, 12, 4) },
    right: { label: "There will be other buses", fx: f(-4, 5, -9, -6) },
  },
  {
    id: "gown", pool: 4, who: "Dana", kind: "host", art: P("dana", { mood: "o", brows: "up", prop: "gown" }),
    text: "Dana walks in wearing a dressing gown, looks at you, and says, “Oh. You’re still here.” It isn’t a question.",
    left: { label: "“Just leaving!” Do not leave.", fx: f(0, -5, 7, -10) },
    right: { label: "Offer to make her a coffee", fx: f(3, 7, -5, 8) },
  },
  {
    id: "daylight", pool: 4, who: "The bathroom mirror", kind: "brain", art: S("mirror", undefined, "sky"),
    text: "The bathroom mirror, now in daylight. Somebody has drawn a tiny moustache on you. It suits you.",
    left: { label: "Keep the moustache", fx: f(0, 10, -9, -12) },
    right: { label: "Scrub for five minutes", fx: f(4, -5, 5, 8) },
  },
  {
    id: "dawnphoto", pool: 4, who: "Somebody’s phone", kind: "scene", art: S("phone", "camera"),
    text: "Someone wants a “morning after” group photo. You look like a ghost who has lost an argument.",
    left: { label: "Front and centre", fx: f(0, 10, -6, -10) },
    right: { label: "Volunteer to take it", fx: f(0, -7, 4, 8) },
  },
  {
    id: "recycling", pool: 4, when: { maxMinutes: 595 }, who: "The recycling", kind: "scene", art: S("bottles", "empty"),
    text: "The recycling is full of bottles. The bin men come at seven. The bin is very, very loud.",
    left: { label: "Carry it out like a hero", fx: f(4, 5, 7, 12) },
    right: { label: "Finish the dregs first", fx: f(-12, 5, -4, -12) },
  },
  {
    id: "jogger", pool: 4, who: "The neighbour", kind: "guest", tag: "Not a guest", art: P("neighbor", { mood: "smile", brows: "up" }),
    text: "The neighbour from earlier jogs past the window. He waves. You’re holding a piece of toast like a phone.",
    left: { label: "Wave with the toast", fx: f(0, 10, -6, -8) },
    right: { label: "Duck below the sill", fx: f(0, -5, 9, 4) },
  },
  {
    id: "battery", pool: 4, who: "Your phone", kind: "phone", art: S("phone", "low"),
    text: "Your phone is at 4%. It holds eleven unread messages and a photo of a goose. You don’t remember the goose.",
    left: { label: "Read the messages", fx: f(4, -5, 12, 4) },
    right: { label: "Set the goose as your wallpaper", fx: f(0, 10, -9, -6), flag: "goose" },
  },
  {
    id: "coffee", pool: 4, who: "The coffee", kind: "scene", art: S("glass", "coffee", "tang"),
    text: "Someone found the coffee. There is one clean mug. Four of you are looking at it.",
    left: { label: "Claim the mug", fx: f(6, 7, 4, -8) },
    right: { label: "Irish coffee. It’s basically breakfast.", fx: f(-12, 7, -6, -6) },
  },
  {
    id: "doorstep", pool: 4, when: { maxMinutes: 630 }, who: "A stranger", kind: "guest", art: P("nice", { mood: "o" }),
    text: "You and a stranger are watching the sunrise from the front step. One of you says “wow” every ninety seconds.",
    left: { label: "Say “wow.” Share their warm can.", fx: f(-8, -4, -12, 0) },
    right: { label: "Ask their name, finally", fx: f(3, 7, 5, 6) },
  },
  {
    id: "brunch", pool: 4, who: "Dana", kind: "host", art: P("dana", { mood: "smile" }),
    text: "Dana asks if anyone wants to stay for brunch. She is holding the front door open as she asks.",
    left: { label: "“I’d love to! Is there prosecco?”", fx: f(-10, -7, 5, -12) },
    right: { label: "Read the door. Hug. Go.", fx: f(3, 7, -5, 10) },
  },
  {
    id: "laststand", pool: 4, who: "The front door", kind: "scene", art: S("sunrise", undefined, "tang"),
    when: { maxMinutes: 720, minMinutes: 570 }, weight: 3,
    text: "The sun is fully up. Dana is asleep. Kyle is asleep. You are the last one standing.",
    left: { label: "Walk home into the sunrise", fx: f(5, 10, -10, 5), end: "dawn" },
    right: { label: "Make breakfast for no one", fx: f(4, -5, 5, -6) },
  },

  /* ═════════════ INNER VOICE · only when a meter is near the edge ═════════════ */
  {
    id: "v_tilt", pool: "any", who: "Your inner voice", kind: "brain", art: S("brain", "tilt", "plum"),
    when: { stat: "sobriety", below: 22 },
    text: "The room has developed a slight tilt. You’re the only one who’s noticed. You’re leaning to correct for it.",
    left: { label: "Sit down. Eat bread.", fx: f(13, -5, 5, 4) },
    right: { label: "Lean harder", fx: f(-7, 5, -6, -6) },
  },
  {
    id: "v_chewing", pool: "any", who: "Your inner voice", kind: "brain", art: S("brain", "nom", "sky"),
    when: { stat: "sobriety", above: 80 },
    text: "You can hear everybody chewing. All of them. Individually. Someone near you is breathing through their mouth.",
    left: { label: "Drink something. Anything.", fx: f(-14, 0, -5, -4) },
    right: { label: "Count the chewers", fx: f(4, -5, 7, 4) },
  },
  {
    id: "v_2014", pool: "any", who: "Your inner voice", kind: "brain", art: S("brain", "2014", "brick"),
    when: { stat: "anxiety", above: 78 },
    text: "Your brain chooses this moment to replay something you said in 2014. In full. With the face you made.",
    left: { label: "Find somewhere quiet", fx: f(4, -5, -14, 4) },
    right: { label: "Tell someone about 2014", fx: f(0, -4, 7, -6) },
  },
  {
    id: "v_backflip", pool: "any", who: "Your inner voice", kind: "brain", art: S("brain", "flip", "must"),
    when: { stat: "anxiety", below: 22 },
    text: "You feel incredible. You feel like you could do a backflip. You have never done a backflip.",
    left: { label: "Sit on your hands", fx: f(4, -5, 12, 6) },
    right: { label: "Start stretching", fx: f(0, 7, -9, -9) },
  },
  {
    id: "v_doorframe", pool: "any", who: "Your inner voice", kind: "brain", art: S("brain", "shades", "teal"),
    when: { stat: "cool", above: 80 },
    text: "You catch yourself leaning in a doorframe like an album cover. You have been doing it for some time.",
    left: { label: "Do something dorky on purpose", fx: f(0, -14, 4, -4) },
    right: { label: "Adjust the lean", fx: f(0, 7, -5, -4) },
  },
  {
    id: "v_ownjoke", pool: "any", who: "Your inner voice", kind: "brain", art: S("brain", "haha", "rose"),
    when: { stat: "cool", below: 22 },
    text: "You laughed at your own joke before you’d finished telling it. The joke is still going. So is the laugh.",
    left: { label: "Stop. Ask them a question.", fx: f(0, 12, 5, 4) },
    right: { label: "Finish strong", fx: f(0, -7, -4, -5) },
  },
  {
    id: "v_filming", pool: "any", who: "Your inner voice", kind: "brain", art: S("brain", "rec", "night"),
    when: { stat: "dignity", below: 22 },
    text: "Somewhere in this room, a phone is recording. You can feel it the way animals feel earthquakes.",
    left: { label: "Find a wall and stand against it", fx: f(4, -5, 5, 13) },
    right: { label: "Give the phone a show", fx: f(-5, 7, -7, -7) },
  },
  {
    id: "v_coaster", pool: "any", who: "Your inner voice", kind: "brain", art: S("glass", "coaster", "cobalt"),
    when: { stat: "dignity", above: 80 },
    text: "You’ve been holding a coaster for twenty minutes, waiting for someone to put a drink down without one.",
    left: { label: "Put the coaster down. Dance.", fx: f(-5, 5, -4, -13) },
    right: { label: "Get a second coaster", fx: f(3, -5, 4, 6) },
  },

  /* ═════════════ ARC K · The hummus rival ═════════════ */
  {
    id: "marcus_hummus", pool: "arc", who: "Marcus", kind: "guest", art: P("marcus"),
    text: "A man called Marcus also brought hummus. He’s standing at the lineup with his arms folded. “May the best dip win.”",
    left: { label: "“It’s not a competition.”", fx: f(0, -7, -5, 8), then: [then("marcus_count", 4, 7)] },
    right: { label: "Shake on it. Firmly.", fx: f(0, 10, 7, -6), flag: "rival", then: [then("marcus_count", 4, 7)] },
  },
  {
    id: "marcus_count", pool: "arc", minPhase: 2, who: "Marcus", kind: "guest", art: P("marcus", { mood: "grin", brows: "up" }),
    text: "Final count: Marcus’s hummus is gone. Yours has one carrot in it, standing upright like a flag. Marcus is doing a lap.",
    left: { label: "Concede with dignity", fx: f(0, -5, -6, 12) },
    right: { label: "Claim yours was “for later”", fx: f(0, 5, 5, -10) },
  },

  /* ═════════════ ARC L · The keys ═════════════ */
  {
    id: "keys_search", pool: "arc", who: "The coat bed", kind: "scene", art: S("coats"),
    text: "You’re going through the coat pile for your keys. A man walks in and catches you, elbow-deep in someone’s pockets.",
    left: { label: "Explain everything, calmly", fx: f(0, -7, 7, 6), then: [then("keys_found", 5, 8)] },
    right: { label: "“Found it!” Hold up a random lip balm.", fx: f(0, 7, -4, -10), then: [then("keys_found", 5, 8)] },
  },
  {
    id: "keys_found", pool: "arc", minPhase: 3, who: "The fridge", kind: "scene", art: S("fridge", "keys", "night"),
    text: "Your keys were in the fridge. Next to Dana’s lunch. You have no memory of this, but it does feel like you.",
    left: { label: "Thank the fridge", fx: f(0, 5, -12, -6), flag: "fridgekeys" },
    right: { label: "Never tell anyone", fx: f(3, 0, -9, 6) },
  },

  /* ═════════════ ARC M · Sam ═════════════ */
  {
    id: "sam_almost", pool: "arc", minPhase: 1, who: "Sam", kind: "guest", art: P("sam", { mood: "smile", prop: "cup" }),
    text: "You and the laugher (Sam, it turns out) are finally about to talk. Then Kyle arrives between you with a tray.",
    left: { label: "Lean around Kyle", fx: f(0, 7, 7, -6), then: [then("sam_leaving", 5, 9)] },
    right: { label: "Take a shot from the tray. Regroup.", fx: f(-18, 5, -6, -4), then: [then("sam_leaving", 6, 10)] },
  },
  {
    id: "sam_leaving", pool: "arc", minPhase: 3, who: "Sam", kind: "guest", art: P("sam", { mood: "smile", brows: "up" }),
    text: "Sam is leaving. They pause at the door. “I didn’t get your number,” they say, already holding out their phone.",
    left: { label: "Type it in. Carefully.", fx: f(0, 12, 7, 6), flag: "sam" },
    right: { label: "“I’ll find you.” Wink.", fx: f(0, 7, -6, -12) },
  },

  /* ═════════════ ARC N · Surge ═════════════ */
  {
    id: "uber_mid", pool: "arc", minPhase: 2, who: "Your phone", kind: "phone", art: S("phone", "x2.6"),
    text: "Ride prices are now 2.6×. The app has added a little flame icon. It seems pleased.",
    left: { label: "Pay it. Leave in ten.", fx: f(3, -5, -6, 8), then: [then("uber_clive", 3, 5)] },
    right: { label: "Screenshot it as a joke", fx: f(-5, 7, 5, -4), then: [then("uber_clive", 3, 5)] },
  },
  {
    id: "uber_clive", pool: "arc", minPhase: 3, who: "Your phone", kind: "phone", art: S("phone", "clive"),
    text: "A driver named Clive is outside. You don’t remember booking Clive. Clive has been waiting six minutes.",
    left: { label: "Go out and apologise to Clive", fx: f(4, -5, 7, 10) },
    right: { label: "Cancel on Clive", fx: f(0, 5, -6, -10), flag: "clive" },
  },

  /* ═════════════ ARC O · Kevin is missing ═════════════ */
  {
    id: "kevin_gone", pool: "arc", minPhase: 2, who: "Dana", kind: "host", art: P("dana", { mood: "o", brows: "worried" }),
    text: "“Has anyone seen Kevin?” Dana is looking under things. You were, technically, the last person Kevin sat on.",
    left: { label: "Lead the search", fx: f(3, 5, 7, 10), then: [then("kevin_roof", 3, 5)] },
    right: { label: "“Cats do this. It’s fine.”", fx: f(0, 5, -5, -10), then: [then("kevin_roof", 3, 5)] },
  },
  {
    id: "kevin_roof", pool: "arc", minPhase: 3, who: "Kevin", kind: "scene", tag: "Cat", art: S("cat", undefined, "night"),
    text: "Kevin is on the shed roof. He is looking at you specifically. He has never looked at anyone else.",
    left: { label: "Climb up and apologise", fx: f(0, 7, 9, -8), flag: "kevin" },
    right: { label: "Open a tin of tuna. Wait.", fx: f(4, -4, -9, 6), flag: "kevin" },
  },

  /* ═════════════ 🎄 CHRISTMAS PARTY ═════════════ */
  {
    id: "xmas_jumper", pool: 0, theme: "xmas", who: "Dana", kind: "host", art: P("dana", { mood: "grin" }),
    text: "Dana is wearing a Christmas jumper that lights up. “It’s a jumper party!” she says. Nobody said it was a jumper party.",
    left: { label: "Borrow a spare from her drawer", fx: f(0, -7, -6, 8), flag: "jumper" },
    right: { label: "“I’m dressed as January.”", fx: f(0, 10, 4, -6) },
  },
  {
    id: "xmas_santa", pool: 0, theme: "xmas", starter: true, who: "The gift pile", kind: "scene", art: S("tree", "gifts"),
    text: "There’s a Secret Santa. You forgot. The only thing in your pockets is the bottle opener off your keyring.",
    left: { label: "Wrap the bottle opener in a napkin", fx: f(0, 5, 7, -8), flag: "opener", then: [then("xmas_reveal", 6, 10)] },
    right: { label: "Confess to Dana now", fx: f(0, -7, -6, 10) },
  },
  {
    id: "xmas_mulled", pool: 0, theme: "xmas", who: "The hob", kind: "scene", art: S("punch", "mulled", "brick"),
    text: "There’s mulled wine on the hob. It smells like a candle shop. Someone has added a whole orange, unpeeled.",
    left: { label: "Ladle a big one", fx: f(-17, 5, -9, -4) },
    right: { label: "Just smell it. Deeply.", fx: f(0, -5, -5, 5) },
  },
  {
    id: "xmas_mariah", pool: 1, theme: "xmas", who: "The speaker", kind: "scene", art: S("speaker", undefined, "brick"),
    text: "The opening bells of THAT song begin. The kitchen goes silent, the way a field goes silent before a storm.",
    left: { label: "Hit the high note", fx: f(-5, 12, -12, -12) },
    right: { label: "“Every year. Every single year.”", fx: f(0, 5, 5, 6) },
  },
  {
    id: "xmas_cracker", pool: 1, theme: "xmas", who: "A cracker", kind: "scene", art: S("cracker"),
    text: "Someone holds out a cracker. You pull. You get the paper crown, the joke and a tiny screwdriver.",
    left: { label: "Wear the crown all night", fx: f(0, 7, -7, -6), flag: "crown" },
    right: { label: "Read the joke out loud", fx: f(0, -9, 4, 5) },
  },
  {
    id: "xmas_mistletoe", pool: 2, theme: "xmas", who: "The doorway", kind: "scene", art: S("door", "mistletoe", "moss"),
    text: "You’ve stopped in a doorway. Everybody is pointing up. Opposite you, also stopped, is Gareth.",
    left: { label: "Kiss Gareth on the forehead", fx: f(0, 10, 7, -12) },
    right: { label: "Step aside with a little bow", fx: f(0, -5, -6, 8) },
  },
  {
    id: "xmas_tree", pool: 2, theme: "xmas", who: "The tree", kind: "scene", art: S("tree"),
    text: "You brushed past the tree and a bauble fell off. It didn’t break. It rolled under the sofa, which is worse.",
    left: { label: "Go in after it", fx: f(0, -5, 4, -8) },
    right: { label: "Hang a satsuma in its place", fx: f(0, 10, -5, -6), flag: "satsuma" },
  },
  {
    id: "xmas_mum", pool: 2, theme: "xmas", who: "Dana’s mum", kind: "guest", art: P("mum"),
    text: "Dana’s mum is here. She would like to know what you do, whether you’re seeing anyone and why not.",
    left: { label: "Answer all three honestly", fx: f(3, -9, 9, 10) },
    right: { label: "“I’m in consulting.” Refill her glass.", fx: f(-6, 7, -6, -4) },
  },
  {
    id: "xmas_carols", pool: 3, when: { maxMinutes: 539 }, theme: "xmas", who: "The front door", kind: "scene", art: S("door", "carols", "night"),
    text: "Six of you have decided to go carolling. It’s three in the morning. You know half of one carol.",
    left: { label: "Lead with confidence", fx: f(-5, 10, -9, -12) },
    right: { label: "Talk them down from it", fx: f(4, -5, 5, 10) },
  },
  {
    id: "xmas_reveal", pool: "arc", minPhase: 2, theme: "xmas", who: "Dana’s mum", kind: "guest", art: P("mum", { mood: "flat", brows: "up" }),
    text: "Secret Santa is happening. Dana’s mum is unwrapping a napkin. Inside: one bottle opener, still on its little ring.",
    left: { label: "“It’s… vintage.”", fx: f(0, 7, 7, -12), flag: "gifted" },
    right: { label: "Stand up. Own it.", fx: f(0, -5, -6, 12) },
  },
  {
    id: "xmas_sprouts", pool: 4, theme: "xmas", who: "The fridge", kind: "scene", art: S("fridge", "sprouts", "moss"),
    text: "Breakfast options: one mince pie, cold, and a Tupperware of last year’s sprouts. Somebody has labelled them “NO.”",
    left: { label: "Mince pie and the last of the Baileys", fx: f(-9, 0, -6, 4) },
    right: { label: "Respect the label. Eat the sprouts.", fx: f(5, 10, 5, -10) },
  },

  /* ═════════════ 🎂 DANA’S 30TH ═════════════ */
  {
    id: "bday_card", pool: 0, theme: "birthday", starter: true, who: "The birthday card", kind: "scene", art: S("card", "bday"),
    text: "There’s a card going round for Dana. Everyone’s written something lovely. There’s one small gap left, at the bottom.",
    left: { label: "“Happy birthday! x”", fx: f(0, -6, -5, 6) },
    right: { label: "Write a paragraph about a memory you’re not sure happened", fx: f(0, 8, 6, -8), then: [then("bday_card_read", 6, 9)] },
  },
  {
    id: "bday_gift", pool: 0, theme: "birthday", who: "Your hands", kind: "brain", art: S("brain", "ahem", "rose"),
    text: "You forgot a present. The petrol station on the corner sells flowers, firewood and phone chargers.",
    left: { label: "Give Dana a bag of firewood", fx: f(0, 10, -4, -8), flag: "firewood" },
    right: { label: "Say the present is “an experience”", fx: f(0, -5, 7, 4) },
  },
  {
    id: "bday_balloons", pool: 0, theme: "birthday", who: "The balloons", kind: "scene", art: S("balloons"),
    text: "Someone was sent to blow up forty balloons. They’re on balloon nine and have gone slightly grey.",
    left: { label: "Take over. Lungs of steel.", fx: f(3, 8, 5, -6) },
    right: { label: "Hand them a bag of balloons and back away", fx: f(0, -5, -6, 4) },
  },
  {
    id: "bday_hat", pool: 1, theme: "birthday", who: "Your party hat", kind: "scene", art: S("balloons", undefined, "sky"),
    text: "Everyone has a party hat. The elastic on yours snaps straight away and hits a man in the eye.",
    left: { label: "Apologise to the man", fx: f(0, -7, 7, 8) },
    right: { label: "Wear it balanced, no elastic, all night", fx: f(0, 10, -5, -8) },
  },
  {
    id: "bday_age", pool: 1, theme: "birthday", who: "Dana’s auntie", kind: "guest", art: P("mum", { mood: "o", brows: "up" }),
    text: "Dana’s auntie asks you, loudly, how old Dana is now. Dana is right there. Dana is making eye contact.",
    left: { label: "“Twenty-five, isn’t she?”", fx: f(0, 10, 7, -6) },
    right: { label: "“Old enough to know better!”", fx: f(0, -9, -4, 6) },
  },
  {
    id: "bday_cake", pool: 2, theme: "birthday", who: "The cake", kind: "scene", art: S("cake", "lit"),
    text: "The lights go off and the cake comes out. The singing starts a fraction too low and there’s no way out of it.",
    left: { label: "Harmonise. Commit.", fx: f(-4, 10, -9, -10) },
    right: { label: "Mouth the words", fx: f(0, -6, 5, 6) },
  },
  {
    id: "bday_speech", pool: 2, theme: "birthday", who: "Dana’s best friend", kind: "guest", art: P("priya", { prop: "phone" }),
    text: "Dana’s best friend is giving a speech from her phone. She’s scrolling. She’s still scrolling.",
    left: { label: "Start a slow clap to wrap it up", fx: f(0, 10, 7, -12) },
    right: { label: "Settle in. Top up your glass.", fx: f(-12, 0, -7, 4) },
  },
  {
    id: "bday_leftover", pool: 3, theme: "birthday", who: "The cake", kind: "scene", art: S("cake", undefined, "night"),
    text: "There’s half a birthday cake left, with a fork stuck in the top like a flag.",
    left: { label: "Claim the territory", fx: f(7, 0, -9, -8) },
    right: { label: "Wrap it in foil for Dana", fx: f(0, -5, 0, 10) },
  },
  {
    id: "bday_firewood", pool: 4, theme: "birthday", who: "Dana", kind: "host", art: P("dana", { mood: "flat", brows: "up" }),
    when: { flag: "firewood" }, weight: 3,
    text: "Dana is opening presents on the sofa. She gets to the bag of firewood, reads the tag, and looks at you for a long time.",
    left: { label: "“It’s for your new life as a woodsman.”", fx: f(0, 10, 5, -8) },
    right: { label: "“They were out of flowers.”", fx: f(0, -6, -6, 6) },
  },
  {
    id: "bday_card_read", pool: "arc", minPhase: 2, theme: "birthday", who: "Dana", kind: "host", art: P("dana", { mood: "o", brows: "up" }),
    text: "Dana is reading the card out to the room. She’s reached your paragraph. She pauses at the bit about the canal boat.",
    left: { label: "“You remember the canal boat!”", fx: f(0, 7, 9, -10), flag: "canalboat" },
    right: { label: "“Must be someone else’s writing.”", fx: f(0, -5, -6, -6) },
  },

  /* ═════════════ 📦 THE HOUSEWARMING ═════════════ */
  {
    id: "hw_tour", pool: 0, theme: "housewarming", who: "Dana", kind: "host", art: P("dana", { mood: "grin" }),
    text: "Dana is giving the tour. “And this is the room where we’ll put things.” It is entirely boxes.",
    left: { label: "Ask about the period features", fx: f(0, -7, -5, 8) },
    right: { label: "“So much potential!”", fx: f(0, 6, 4, -4) },
  },
  {
    id: "hw_plant", pool: 0, theme: "housewarming", who: "The windowsill", kind: "scene", art: S("fern", undefined, "mint"),
    text: "You brought a houseplant. So did everyone else. The windowsill looks like a garden centre.",
    left: { label: "Name yours before anyone else can", fx: f(0, 8, -4, -6) },
    right: { label: "Quietly take it home again later", fx: f(0, -5, 5, 4) },
  },
  {
    id: "hw_shoes", pool: 0, theme: "housewarming", who: "The new carpet", kind: "scene", art: S("sock", undefined, "sand"),
    text: "The new carpet is cream. Dana asks everyone to take their shoes off, then looks at you specifically.",
    left: { label: "Shoes off. Socks on show.", fx: f(0, 5, -4, -6) },
    right: { label: "Hover on the doormat all night", fx: f(0, -6, 5, 6) },
  },
  {
    id: "hw_boxes", pool: 1, theme: "housewarming", who: "A box marked FRAGILE", kind: "scene", art: S("boxes"),
    text: "A box marked FRAGILE is being used as a table. Someone has put a pint on it.",
    left: { label: "Rescue the box", fx: f(0, -6, 6, 10) },
    right: { label: "Put your drink on it too", fx: f(-4, 7, -5, -8) },
  },
  {
    id: "hw_neighbours", pool: 1, theme: "housewarming", who: "The new neighbours", kind: "guest", art: P("neighbor", { mood: "smile", brows: "up" }),
    text: "The new neighbours have popped round to say hello. They’re holding a printed list of bin days.",
    left: { label: "Learn the bin days", fx: f(0, -9, -4, 10) },
    right: { label: "Bring them into the kitchen", fx: f(-6, 10, 4, -6) },
  },
  {
    id: "hw_gerald", pool: 1, theme: "housewarming", who: "Gerald", kind: "scene", tag: "Fern", art: S("fern"),
    text: "Gerald the fern has moved house too. He’s got the best spot by the window, which used to be yours.",
    left: { label: "Make peace with Gerald", fx: f(0, -4, -6, 6) },
    right: { label: "Move him two inches to the left", fx: f(0, 6, 5, -6), flag: "gerald" },
  },
  {
    id: "hw_paint", pool: 2, theme: "housewarming", who: "The paint samples", kind: "scene", art: S("door", undefined, "mint"),
    text: "Someone has found the paint samples on the wall and is ranking them out loud. They hate “Elephant’s Breath”.",
    left: { label: "Defend Elephant’s Breath", fx: f(0, -6, 5, 4) },
    right: { label: "Add a sample of your own in Sharpie", fx: f(0, 10, -6, -12) },
  },
  {
    id: "hw_key", pool: 2, theme: "housewarming", who: "Dana", kind: "host", art: P("dana", { mood: "smile" }),
    text: "Dana gives you a spare key “for emergencies”. You have known Dana for eight months.",
    left: { label: "Put it on your keyring", fx: f(0, 6, 8, -4) },
    right: { label: "Hand it back, gently", fx: f(0, -5, -6, 8) },
  },
  {
    id: "hw_boxbed", pool: 3, theme: "housewarming", who: "The hallway", kind: "scene", art: S("boxes", undefined, "night"),
    text: "Three people are asleep on a pile of flattened boxes in the hall. It looks genuinely comfortable.",
    left: { label: "Join the box people", fx: f(5, -6, -12, -8) },
    right: { label: "Step over them like a hero", fx: f(0, 7, 4, 6) },
  },
  {
    id: "hw_flatpack", pool: 4, when: { maxMinutes: 660 }, theme: "housewarming", who: "The wardrobe", kind: "scene", art: S("boxes", undefined, "tang"),
    text: "At sunrise someone decides to build Dana’s wardrobe. There are 214 screws and one Allen key.",
    left: { label: "Hold the instructions", fx: f(4, -5, 6, 6) },
    right: { label: "Lead the build", fx: f(0, 12, 7, -6) },
  },

  /* ═════════════ ✈️ JESS’S LEAVING DO ═════════════ */
  {
    id: "jess_intro", pool: 0, theme: "leaving", starter: true, who: "Jess", kind: "guest", art: P("jess"),
    text: "It’s Jess’s leaving do. She moves to Melbourne on Tuesday. She keeps saying “it’s not forever” in a voice that means it is.",
    left: { label: "“We’ll visit!”", fx: f(0, -5, 6, 6), then: [then("jess_cry", 8, 12)] },
    right: { label: "Ask about the spiders", fx: f(0, 8, -4, -6), then: [then("jess_cry", 8, 12)] },
  },
  {
    id: "jess_card", pool: 0, theme: "leaving", who: "The leaving card", kind: "scene", art: S("card", "leaving"),
    text: "There’s a giant leaving card. The only space left is next to someone’s drawing of a kangaroo, which is anatomically alarming.",
    left: { label: "Write around the kangaroo", fx: f(0, -5, 4, 6) },
    right: { label: "Improve the kangaroo", fx: f(0, 10, -6, -10) },
  },
  {
    id: "jess_cape", pool: 1, theme: "leaving", who: "A man in a flag", kind: "guest", art: P("vest", { mood: "grin" }),
    text: "A man is wearing an Australian flag as a cape. He has never been to Australia. He has opinions about it.",
    left: { label: "Ask him about Australia", fx: f(0, -7, -4, 6) },
    right: { label: "Borrow the cape", fx: f(-4, 10, -6, -8) },
  },
  {
    id: "jess_room", pool: 1, theme: "leaving", who: "Jess’s room", kind: "scene", art: S("boxes", undefined, "sky"),
    text: "Jess’s room is empty except for a mattress and a framed photo of a dog nobody recognises.",
    left: { label: "Ask about the dog", fx: f(0, -5, -6, 4) },
    right: { label: "Lie on the mattress for a minute", fx: f(5, -4, -9, -6) },
  },
  {
    id: "jess_slides", pool: 2, theme: "leaving", who: "The slideshow", kind: "scene", art: S("phone", "camera", "teal"),
    text: "There’s a slideshow of Jess through the years. You’re in one photo, in the background, eating.",
    left: { label: "Point at yourself, delighted", fx: f(0, 8, -5, -8) },
    right: { label: "Pretend that isn’t you", fx: f(0, -6, 5, 4) },
  },
  {
    id: "jess_stuff", pool: 2, theme: "leaving", who: "Jess", kind: "guest", art: P("jess", { mood: "grin" }),
    text: "Jess is giving away everything she can’t take. You’re now holding a lamp, a blender and a guitar you can’t play.",
    left: { label: "Take the lot", fx: f(0, 6, 7, -8), flag: "jessstuff" },
    right: { label: "Just the lamp, thanks", fx: f(0, -4, -4, 5) },
  },
  {
    id: "jess_goon", pool: 3, theme: "leaving", who: "Jess", kind: "guest", art: P("jess", { prop: "bottle" }),
    text: "Jess wants one last shot with everyone, for the road. She’s pouring something from a box with a tap.",
    left: { label: "One for Jess", fx: f(-20, 8, -8, -4) },
    right: { label: "Raise a water. Say something lovely.", fx: f(5, -5, 4, 10) },
  },
  {
    id: "jess_taxi", pool: 4, theme: "leaving", who: "A taxi", kind: "phone", art: S("phone", "clive", "sky"),
    text: "Jess’s airport taxi isn’t until Tuesday. Someone booked one for now, by accident. It’s outside, meter running.",
    left: { label: "Wave it off with ceremony", fx: f(0, 10, -5, -6) },
    right: { label: "Pay him to go round the block", fx: f(5, -5, -8, 6) },
  },
  {
    id: "jess_cry", pool: "arc", minPhase: 2, theme: "leaving", who: "Jess", kind: "guest", art: P("jess", { mood: "cry", brows: "worried" }),
    text: "Jess is crying in the kitchen. She’s not sure about Melbourne. She’s holding your arm quite hard.",
    left: { label: "“You’re going to love it.”", fx: f(0, -4, -6, 8) },
    right: { label: "“Stay. Cancel the flight.”", fx: f(-5, 6, 8, -10), flag: "jessstay" },
  },

  /* ═════════════ 💍 DANA AND LEON’S ENGAGEMENT ═════════════ */
  {
    id: "eng_ring", pool: 0, theme: "engagement", starter: true, who: "The ring", kind: "scene", art: S("ring"),
    text: "Dana and Leon are engaged. Everyone is being shown the ring. You’re next. You know nothing about rings.",
    left: { label: "“Is that… a carat?”", fx: f(0, -6, 7, -4) },
    right: { label: "Gasp. Hold it up to the light.", fx: f(0, 8, -4, -6), then: [then("eng_lost", 9, 13)] },
  },
  {
    id: "eng_story", pool: 0, theme: "engagement", who: "Leon", kind: "guest", art: P("leon"),
    text: "Leon is telling the proposal story. It involved a hot-air balloon and a string quartet. The quartet got airsick.",
    left: { label: "Ask after the quartet", fx: f(0, 8, -4, -4) },
    right: { label: "“So, no pressure on the rest of us.”", fx: f(0, 6, 6, -8) },
  },
  {
    id: "eng_when", pool: 1, theme: "engagement", who: "A stranger", kind: "guest", art: P("asker", { mood: "grin" }),
    text: "A stranger asks when it’s your turn to get married. You’re not seeing anyone. You’re holding two drinks.",
    left: { label: "“Soon,” mysteriously", fx: f(0, 10, 6, -8) },
    right: { label: "“They’re both for me.”", fx: f(-6, 6, -5, -6) },
  },
  {
    id: "eng_napkins", pool: 1, theme: "engagement", who: "Dana’s mum", kind: "guest", art: P("mum", { prop: "phone" }),
    text: "Dana’s mum has a wedding planner on speakerphone. She wants everyone’s view on napkin colours. Now.",
    left: { label: "“Sage.” Confidently.", fx: f(0, 8, 5, 4) },
    right: { label: "Back slowly out of the room", fx: f(0, -6, -6, -4) },
  },
  {
    id: "eng_bestman", pool: 2, theme: "engagement", who: "The best man", kind: "guest", art: P("founder", { mood: "grin" }),
    text: "Leon’s best man is trying his speech out on you. The wedding is eleven months away. There’s a long section about Magaluf.",
    left: { label: "Cut the Magaluf section", fx: f(0, 7, 6, 6) },
    right: { label: "Help punch up the Magaluf section", fx: f(-4, 10, -6, -12) },
  },
  {
    id: "eng_dance", pool: 2, theme: "engagement", who: "The living room", kind: "scene", art: S("crowd", undefined, "rose"),
    text: "Someone puts on a slow song and shouts “FIRST DANCE!” Dana and Leon aren’t dancing. You’re in the middle of the floor.",
    left: { label: "Dance alone, magnificently", fx: f(-4, 10, -12, -12) },
    right: { label: "Pull them onto the floor", fx: f(0, 7, 5, 6) },
  },
  {
    id: "eng_dave", pool: 3, theme: "engagement", who: "Leon", kind: "guest", art: P("leon", { mood: "grin", prop: "cup" }),
    text: "Leon puts an arm round you and says you’re definitely invited to the wedding. He calls you “Dave”.",
    left: { label: "Accept, as Dave", fx: f(0, 6, -6, -8), flag: "dave" },
    right: { label: "“It’s not Dave.”", fx: f(0, -5, 6, 6) },
  },
  {
    id: "eng_lost", pool: "arc", minPhase: 3, theme: "engagement", who: "The kitchen", kind: "scene", art: S("ring", "empty", "night"),
    text: "Dana took the ring off to wash up. It’s no longer by the sink. Nine people are on their hands and knees.",
    left: { label: "Check the U-bend", fx: f(0, 8, 7, -6) },
    right: { label: "Check your own pockets, discreetly", fx: f(0, -4, 9, 4) },
  },
  {
    id: "eng_veil", pool: 4, theme: "engagement", who: "The sofa", kind: "scene", art: S("couch", undefined, "rose"),
    text: "Morning. Dana and Leon are asleep on the sofa holding hands. Someone has drawn a tiny veil on Leon.",
    left: { label: "Photo for the wedding slideshow", fx: f(0, 8, -5, -6) },
    right: { label: "Gently wipe the veil off", fx: f(4, -4, 4, 8) },
  },

  /* ═════════════ 🎆 NEW YEAR’S EVE ═════════════ */
  {
    id: "nye_jar", pool: 0, theme: "nye", who: "The resolutions jar", kind: "scene", art: S("glass", "coaster", "night"),
    text: "Dana has a jar for New Year’s resolutions. Everyone has to put one in. Hers is laminated.",
    left: { label: "Write something honest", fx: f(0, -6, -6, 8), then: [then("nye_read", 10, 14)] },
    right: { label: "Write “drink more water” and wink", fx: f(0, 8, -4, -6), then: [then("nye_read", 10, 14)] },
  },
  {
    id: "nye_glasses", pool: 0, theme: "nye", who: "A box of novelty glasses", kind: "scene", art: S("countdown", undefined, "plum"),
    text: "There’s a box of glasses shaped like next year’s numbers. The ones on yours are already bent.",
    left: { label: "Wear them anyway", fx: f(0, 8, -5, -6) },
    right: { label: "Fix them with Sellotape for ten minutes", fx: f(0, -6, 5, 4) },
  },
  {
    id: "nye_plans", pool: 0, theme: "nye", who: "Three people", kind: "guest", art: P("topper"),
    text: "Three people are discussing which party they’ll go on to for midnight. This was meant to be that party.",
    left: { label: "Stay loyal to Dana", fx: f(0, -5, -4, 6) },
    right: { label: "Ask where the better party is", fx: f(0, 9, 5, -8) },
  },
  {
    id: "nye_midnight", pool: 1, theme: "nye", who: "The telly", kind: "scene", art: S("countdown"),
    when: { minMinutes: 160, maxMinutes: 195 }, weight: 5,
    text: "It’s nearly midnight. Everyone’s crowding round the telly for the countdown. You’re standing next to no one in particular.",
    left: { label: "Find someone to hug at midnight", fx: f(0, 8, 9, -6) },
    right: { label: "Hug the fridge. It’s been there for you.", fx: f(0, -4, -8, -8) },
  },
  {
    id: "nye_auld", pool: 1, theme: "nye", who: "The living room", kind: "scene", art: S("crowd", undefined, "night"),
    text: "Auld Lang Syne is happening. Nobody knows the words after the first line. Everyone is committing anyway.",
    left: { label: "Commit hardest", fx: f(-4, 10, -9, -10) },
    right: { label: "Hum, lips barely moving", fx: f(0, -6, 4, 6) },
  },
  {
    id: "nye_fireworks", pool: 2, theme: "nye", who: "Next door’s garden", kind: "scene", art: S("countdown", "fireworks"),
    text: "Next door is setting off fireworks. Kevin the cat is underneath your chair and would like it to stop.",
    left: { label: "Comfort Kevin", fx: f(4, -4, -6, 8) },
    right: { label: "Go out and watch", fx: f(-4, 8, -5, -4) },
  },
  {
    id: "nye_texts", pool: 2, theme: "nye", who: "Your phone", kind: "phone", art: S("phone", "hey", "plum"),
    text: "You’ve sent “HAPPY NEW YEAR!!” to forty contacts. Two of them are dentists. One has replied.",
    left: { label: "Reply to the dentist", fx: f(0, -5, 6, -6) },
    right: { label: "Phone in the fruit bowl. Done.", fx: f(0, 6, -8, 4) },
  },
  {
    id: "nye_firstfoot", pool: 3, theme: "nye", who: "The front door", kind: "scene", art: S("door", undefined, "night"),
    text: "Someone insists on first-footing: a tall, dark stranger must come in with a lump of coal. You’re the only one in a coat.",
    left: { label: "Go out and come back with a briquette", fx: f(0, 10, 5, -6) },
    right: { label: "Point out it’s 3 AM", fx: f(0, -7, 4, 6) },
  },
  {
    id: "nye_sunrise", pool: 4, when: { maxMinutes: 690 }, theme: "nye", who: "Outside", kind: "scene", art: S("sunrise", undefined, "rose"),
    text: "The first sunrise of the year. Someone says “new year, new me” with their face in a bowl of crisps.",
    left: { label: "“New year, new me.” Join the crisps.", fx: f(4, 6, -8, -6) },
    right: { label: "Go for a brisk walk, as a statement", fx: f(7, -4, 6, 8) },
  },
  {
    id: "nye_read", pool: "arc", minPhase: 3, theme: "nye", who: "Dana", kind: "host", art: P("dana", { mood: "grin", prop: "phone" }),
    text: "Dana is reading the resolutions out, anonymously. She reads yours. Everyone turns round to look at you.",
    left: { label: "Stand by it", fx: f(0, 8, 6, 6) },
    right: { label: "Blame Gareth", fx: f(0, 6, -4, -10) },
  },

  /* ═════════════ ARC P · Dana’s ex ═════════════ */
  {
    id: "marco_arrive", pool: 1, starter: true, who: "Marco", kind: "guest", art: P("marco"),
    text: "Dana’s ex, Marco, has turned up. Nobody invited him. He’s brought a bottle of very good wine, which is somehow worse.",
    left: { label: "Keep him busy for Dana", fx: f(0, 6, 8, 6), then: [then("marco_coats", 3, 5)] },
    right: { label: "Tell Dana immediately", fx: f(0, -4, 6, 8), then: [then("marco_coats", 4, 6)] },
  },
  {
    id: "marco_coats", pool: "arc", minPhase: 2, who: "Marco", kind: "guest", art: P("marco", { mood: "frown", brows: "worried", prop: "wine" }),
    text: "Marco has you cornered by the coats. He wants to know if Dana “ever mentions him”.",
    left: { label: "“All the time.”", fx: f(0, 8, 7, -10), then: [then("marco_exit", 3, 5)] },
    right: { label: "“Sorry, who are you?”", fx: f(0, 10, -4, -4), then: [then("marco_exit", 3, 5)] },
  },
  {
    id: "marco_exit", pool: "arc", minPhase: 3, who: "Marco", kind: "guest", art: P("marco", { mood: "smile", prop: "bottle" }),
    text: "Marco is leaving, with his good wine, half-drunk. He hugs you like you’ve been through something together.",
    left: { label: "Hug back", fx: f(0, -4, -8, -4), flag: "marco" },
    right: { label: "Keep the wine", fx: f(-10, 8, -4, -6), flag: "marcowine" },
  },

  /* ═════════════ ARC Q · Where’s your phone ═════════════ */
  {
    id: "phone_lost", pool: 2, starter: true, who: "Your pocket", kind: "brain", art: S("brain", "rec", "brick"),
    text: "You can’t find your phone. You had it a second ago. You’ve checked the same pocket nine times.",
    left: { label: "Get someone to ring it", fx: f(0, -5, 6, 4), then: [then("phone_ring", 1, 2)] },
    right: { label: "Accept a phoneless life", fx: f(0, 8, -6, -4), then: [then("phone_back", 4, 7)] },
  },
  {
    id: "phone_ring", pool: "arc", who: "The fridge", kind: "scene", art: S("fridge", undefined, "rose"),
    text: "Someone rings your phone. Your ringtone starts playing from inside the fridge. It’s a song you would never admit to liking.",
    left: { label: "Retrieve it with dignity", fx: f(0, -5, 7, 4) },
    right: { label: "Let it ring out. Deny everything.", fx: f(0, 8, -4, -8) },
  },
  {
    id: "phone_back", pool: "arc", minPhase: 3, who: "A stranger", kind: "guest", art: P("nice", { prop: "phone" }),
    text: "Someone hands you your phone. It now has 31 new photos on it, all of a lamp.",
    left: { label: "Post the best lamp", fx: f(0, 8, -5, -8), flag: "lamp" },
    right: { label: "Delete them unseen", fx: f(0, -4, 4, 4) },
  },

  /* ═════════════ ARC R · Bev ═════════════ */
  {
    id: "bev_karaoke", pool: 2, starter: true, notIn: ["leaving"], who: "Bev", kind: "guest", art: P("bev", { prop: "mic" }),
    text: "Bev has done three songs on the karaoke machine and scored 98 every time. She’s looking at you.",
    left: { label: "Challenge Bev", fx: f(-4, 10, 8, -6), then: [then("bev_final", 3, 5)] },
    right: { label: "Become Bev’s hype man", fx: f(0, 6, -6, -6), then: [then("bev_final", 3, 5)] },
  },
  {
    id: "bev_final", pool: "arc", minPhase: 3, who: "Bev", kind: "guest", art: P("bev", { mood: "grin", brows: "angry", prop: "mic" }),
    text: "It’s you and Bev in the karaoke final. The song is a ballad. The room has gone very quiet.",
    left: { label: "Go for the key change", fx: f(-6, 12, -10, -12), flag: "karaoke" },
    right: { label: "Concede. Hand Bev the mic.", fx: f(0, -5, -6, 8) },
  },

  /* ═════════════ ARC S · The neighbour, again ═════════════ */
  {
    id: "nb_knock", pool: 1, starter: true, who: "The neighbour", kind: "guest", tag: "Not a guest", art: P("neighbor", { mood: "smile" }),
    text: "The neighbour knocks to ask if you could “keep it down a touch”. He’s very polite. He’s wearing a cardigan.",
    left: { label: "Promise solemnly", fx: f(0, -5, -4, 8), then: [then("nb_return", 6, 9)] },
    right: { label: "Offer him a sausage roll", fx: f(0, 8, 4, -4), then: [then("nb_return", 6, 9)] },
  },
  {
    id: "nb_return", pool: "arc", minPhase: 3, who: "The neighbour", kind: "guest", tag: "Not a guest", art: P("neighbor"),
    text: "The neighbour is back. He’s in a dressing gown now, holding a printout of the local noise regulations.",
    left: { label: "Read the regulations with him", fx: f(3, -6, -6, 8) },
    right: { label: "Invite him in. It’s late.", fx: f(-6, 10, 4, -8), flag: "neighbourin" },
  },
  {
    id: "nb_dj", pool: 4, who: "The neighbour", kind: "guest", tag: "Guest now", art: P("neighbor", { mood: "grin", brows: "up" }),
    when: { flag: "neighbourin" }, weight: 4,
    text: "The neighbour is still here. He’s DJing. He is, unbelievably, very good.",
    left: { label: "Request a song", fx: f(0, 8, -6, -4) },
    right: { label: "Ask about the noise regulations", fx: f(0, -5, 4, 6) },
  },

  /* ═════════════ RARE SURPRISES · roughly one run in thirty ═════════════ */
  {
    id: "rare_lookalike", pool: "any", weight: 0.012, who: "A famous face", kind: "guest", tag: "Rare", art: P("founder", { mood: "smirk" }),
    text: "Someone who looks exactly like a famous actor has arrived. Everyone’s pretending not to notice. So is he.",
    left: { label: "Ask for a selfie", fx: f(0, -6, 7, -8) },
    right: { label: "Treat him like anyone else", fx: f(0, 10, -4, 6) },
  },
  {
    id: "rare_powercut", pool: "any", when: { maxMinutes: 539 }, weight: 0.012, who: "The fuse box", kind: "scene", tag: "Rare", art: S("dark"),
    text: "The power goes out. The music stops. Thirty phone torches come on at once, all pointing at you.",
    left: { label: "Tell a ghost story", fx: f(0, 10, -6, -6) },
    right: { label: "Find the fuse box", fx: f(4, -4, 6, 10) },
  },
  {
    id: "rare_alarm", pool: "any", weight: 0.012, who: "The fire alarm", kind: "scene", tag: "Rare", art: S("toaster", "smoke", "brick"),
    text: "The fire alarm goes and everyone files out into the cold garden. Someone has brought the cheeseboard.",
    left: { label: "Guard the cheeseboard", fx: f(4, 8, -6, -6) },
    right: { label: "Take a headcount", fx: f(3, -5, 5, 10) },
  },
  {
    id: "rare_proposal", pool: "any", weight: 0.012, notIn: ["engagement"], who: "Two strangers", kind: "scene", tag: "Rare", art: S("ring", undefined, "rose"),
    text: "Someone is proposing in the living room. It’s not their party or their living room. They want you to film it.",
    left: { label: "Film it beautifully", fx: f(0, 6, 5, 6) },
    right: { label: "Suggest a different living room", fx: f(0, -6, 7, -6) },
  },
  {
    id: "rare_fox", pool: "any", weight: 0.012, who: "A fox", kind: "scene", tag: "Rare", art: S("cat", "fox", "moss"),
    text: "A fox has walked in through the back door and is eating a sausage roll in the kitchen. Nobody is moving.",
    left: { label: "Shoo it out with a tea towel", fx: f(0, 10, 9, 4) },
    right: { label: "Let the fox have this", fx: f(0, -4, -9, -6) },
  },
  {
    id: "rare_ghost", pool: "any", weight: 0.012, who: "Upstairs", kind: "scene", tag: "Rare", art: S("door", "bed", "plum"),
    text: "Dana mentions, casually, that the house is haunted. Just then the upstairs toilet flushes. Everyone is downstairs.",
    left: { label: "Investigate", fx: f(0, 10, 9, -4) },
    right: { label: "Never go upstairs again", fx: f(0, -5, 6, 6) },
  },

  /* ═════════════ MORE DAWN ═════════════ */
  {
    id: "dawn_milk", pool: 4, when: { maxMinutes: 660 }, who: "The milkman", kind: "guest", art: P("nice", { mood: "smile" }),
    text: "There’s a milkman outside. You didn’t know there were still milkmen. He nods at you like he knows.",
    left: { label: "Nod back", fx: f(0, 6, -5, 4) },
    right: { label: "Buy a pint off him", fx: f(5, -4, -4, 6) },
  },
  {
    id: "dawn_shower", pool: 4, when: { maxMinutes: 590 }, who: "The bathroom", kind: "scene", art: S("bath", undefined, "sky"),
    text: "Someone is singing in the shower. It’s 6 AM and it isn’t their house.",
    left: { label: "Join in from the landing", fx: f(0, 8, -6, -8) },
    right: { label: "Knock and ask for a towel", fx: f(0, -5, 4, 6) },
  },
  {
    id: "dawn_hangover", pool: 4, who: "Your head", kind: "brain", art: S("brain", "2014", "sky"),
    text: "The first wave of the hangover arrives early, like a guest who didn’t read the invite.",
    left: { label: "Paracetamol and a pint of water", fx: f(10, -4, -6, 6) },
    right: { label: "Keep drinking. Postpone it.", fx: f(-14, 6, -6, -6) },
  },
  {
    id: "dawn_bins", pool: 4, who: "Dana", kind: "host", art: P("dana", { mood: "cry", brows: "worried", prop: "gown" }),
    text: "Dana is in the garden in her dressing gown, crying gently at the state of the recycling.",
    left: { label: "Help sort the bottles", fx: f(4, -4, -5, 10) },
    right: { label: "Photo for the group chat", fx: f(0, 8, 4, -10) },
  },
  {
    id: "dawn_kebab", pool: 4, when: { maxMinutes: 590 }, who: "The kitchen", kind: "scene", art: S("pizza", undefined, "tang"),
    text: "Someone has come back with a kebab. It’s half six in the morning. Where is open?",
    left: { label: "Ask no questions. Eat.", fx: f(7, 4, -8, -8) },
    right: { label: "Ask questions", fx: f(0, -4, 6, 4) },
  },
  {
    id: "dawn_parcel", pool: 4, who: "The postman", kind: "guest", art: P("vest", { mood: "smile" }),
    text: "The postman has a parcel for Dana. You sign for it, as Dana.",
    left: { label: "Sign with a flourish", fx: f(0, 4, 6, 2) },
    right: { label: "Sign it “Dave”", fx: f(0, 10, -6, -10), flag: "dave" },
  },
  {
    id: "dawn_blanket", pool: 4, who: "The sofa", kind: "scene", art: S("couch", undefined, "sky"),
    text: "There’s one blanket left and two of you on the sofa. The other person is pretending to be asleep, badly.",
    left: { label: "Share the blanket", fx: f(4, -4, -6, 4) },
    right: { label: "Take the blanket. Survival.", fx: f(4, 6, -5, -8) },
  },
  {
    id: "dawn_gerald", pool: 4, who: "Gerald", kind: "scene", tag: "Fern", art: S("fern", undefined, "sky"),
    text: "In daylight, Gerald the fern looks different. Older. Wiser. He has seen things tonight.",
    left: { label: "Thank Gerald", fx: f(0, -4, -8, -4) },
    right: { label: "Water him, properly this time", fx: f(4, -4, -4, 8) },
  },

  /* ═════════════ TWO MORE WAYS OUT ═════════════ */
  {
    id: "bath_rest", pool: 3, who: "The upstairs bath", kind: "scene", art: S("bath"),
    when: { stat: "sobriety", below: 35 }, weight: 1.2,
    text: "The bath upstairs is empty and dry and, honestly, looks very comfortable.",
    left: { label: "Lie down in it. Just for a minute.", fx: f(5, -6, -10, -6), end: "bath" },
    right: { label: "Go back down to the party", fx: f(3, 4, 4, 4) },
  },
  {
    id: "decks", pool: 3, who: "The laptop", kind: "scene", art: S("speaker", undefined, "plum"),
    when: { minMinutes: 380 }, weight: 0.3,
    text: "The DJ has gone to the loo and left the laptop open. The whole room turns to look at you.",
    left: { label: "Take the decks. Forever.", fx: f(-4, 12, -8, -8), end: "dj" },
    right: { label: "Guard the laptop until he’s back", fx: f(0, -5, 5, 6) },
  },

  /* ═════════════ STATES · only while a meter is over the edge ═════════════ */
  {
    id: "st_floor", pool: "any", when: { state: "sobriety-low" }, who: "The floor", kind: "brain", tag: "Wasted", art: S("brain", "tilt", "plum"),
    text: "The floor is a good place. You’re sitting on it. People are stepping over you, which feels like a compliment.",
    left: { label: "Get up. Water. Now.", fx: f(16, -4, 4, 6) },
    right: { label: "Lie down properly", fx: f(-4, 6, -8, -8) },
  },
  {
    id: "st_love", pool: "any", when: { state: "sobriety-low" }, who: "Your heart", kind: "brain", tag: "Wasted", art: S("brain", "haha", "rose"),
    text: "You’ve decided to tell Dana you love her. Not like that. Like a sister. Like a sister you would fight a bear for.",
    left: { label: "Tell her. Both hands on her shoulders.", fx: f(-4, -6, -6, -10) },
    right: { label: "Save it for a card. Eat some bread.", fx: f(14, -4, 4, 6) },
  },
  {
    id: "st_sober_hold", pool: "any", when: { state: "sobriety-high" }, who: "Everyone", kind: "scene", tag: "Stone-cold sober", art: S("glass", "coaster", "sky"),
    text: "People keep asking you to hold their drink. You are now holding five drinks and none of them are yours.",
    left: { label: "Drink one of them", fx: f(-16, 6, -4, -6) },
    right: { label: "Set up a drinks table", fx: f(4, -5, -4, 8) },
  },
  {
    id: "st_sober_hear", pool: "any", when: { state: "sobriety-high" }, who: "Your ears", kind: "brain", tag: "Stone-cold sober", art: S("brain", "nom", "sky"),
    text: "You’re the only sober person here. You can hear every conversation in the room, and none of them are good.",
    left: { label: "Do a shot to catch up", fx: f(-20, 4, -6, -4) },
    right: { label: "Become the designated listener", fx: f(4, -6, 6, 8) },
  },
  {
    id: "st_circle", pool: "any", when: { state: "cool-low" }, who: "A circle of people", kind: "scene", tag: "Social pariah", art: S("crowd", undefined, "night"),
    text: "A circle of people has quietly closed in front of you, like a door.",
    left: { label: "Wait for a gap, then go big", fx: f(0, 14, 8, -6) },
    right: { label: "Talk to the cat instead", fx: f(0, -4, -8, 0) },
  },
  {
    id: "st_story", pool: "any", when: { state: "cool-low" }, who: "Your story", kind: "brain", tag: "Social pariah", art: S("brain", "ahem", "brick"),
    text: "You start a story. Someone starts another one over the top of yours. Theirs is better.",
    left: { label: "Laugh at theirs, generously", fx: f(0, 12, -4, 4) },
    right: { label: "Finish yours anyway, louder", fx: f(0, -4, 8, -8) },
  },
  {
    id: "st_shades", pool: "any", when: { state: "cool-high" }, who: "Your sunglasses", kind: "brain", tag: "Insufferably cool", art: S("brain", "shades", "teal"),
    text: "You’re wearing sunglasses indoors. It’s dark in here. You can no longer find the dip.",
    left: { label: "Take them off. Find the dip.", fx: f(0, -14, 4, 4) },
    right: { label: "Feel around for the dip", fx: f(0, 6, -4, -6) },
  },
  {
    id: "st_music", pool: "any", when: { state: "cool-high" }, who: "A stranger", kind: "guest", tag: "Insufferably cool", art: P("nice", { mood: "flat" }),
    text: "Someone asks what music you’re into. You say “nothing you’d know”. They walk away.",
    left: { label: "Chase them. Name a real band.", fx: f(0, -12, 6, 6) },
    right: { label: "Lean on the doorframe", fx: f(0, 6, -6, -4) },
  },
  {
    id: "st_arm", pool: "any", when: { state: "anxiety-low" }, who: "Kyle", kind: "guest", tag: "Invincible", art: P("kyle", { mood: "grin" }),
    text: "You’ve challenged Kyle to an arm wrestle. You have never once won an arm wrestle.",
    left: { label: "Back out with a joke", fx: f(0, -4, 12, 6) },
    right: { label: "Roll up your sleeve", fx: f(-4, 8, -6, -10) },
  },
  {
    id: "st_roof", pool: "any", when: { state: "anxiety-low" }, who: "The garage roof", kind: "brain", tag: "Invincible", art: S("brain", "flip", "must"),
    text: "You’re certain you could get onto the garage roof. You’ve already found a wheelie bin.",
    left: { label: "Put the bin back", fx: f(4, -6, 12, 8) },
    right: { label: "Climb", fx: f(0, 10, -6, -12) },
  },
  {
    id: "st_laugh", pool: "any", when: { state: "anxiety-high" }, who: "The room", kind: "scene", tag: "Spiralling", art: S("crowd", undefined, "brick"),
    text: "Everyone is laughing and you’re sure it’s at you. It isn’t. It almost certainly isn’t.",
    left: { label: "Join in the laughing", fx: f(0, 6, -14, -4) },
    right: { label: "Ask everyone what’s so funny", fx: f(0, -6, 8, -4) },
  },
  {
    id: "st_sorry", pool: "any", when: { state: "anxiety-high" }, who: "Your phone", kind: "phone", tag: "Spiralling", art: S("phone", "dots", "brick"),
    text: "You’ve drafted a text apologising for something you said earlier. Nobody remembers what you said earlier.",
    left: { label: "Delete it. Breathe.", fx: f(0, 4, -14, 4) },
    right: { label: "Send it", fx: f(0, -6, 4, -8) },
  },
  {
    id: "st_hat", pool: "any", when: { state: "dignity-low" }, who: "A man without a hat", kind: "guest", tag: "Shameless", art: P("vest", { mood: "frown", brows: "angry" }),
    text: "You’re wearing someone else’s hat. And his jacket. He has noticed.",
    left: { label: "Give it all back", fx: f(0, -6, 4, 14) },
    right: { label: "Ask for the shoes as well", fx: f(0, 8, -6, -6) },
  },
  {
    id: "st_conga", pool: "any", when: { state: "dignity-low" }, who: "The conga line", kind: "scene", tag: "Shameless", art: S("crowd", undefined, "rose"),
    text: "You’ve started a conga line. It has two people in it and one of them is you.",
    left: { label: "Quietly end the conga", fx: f(0, -5, 4, 12) },
    right: { label: "Conga into the garden", fx: f(-4, 8, -6, -6) },
  },
  {
    id: "st_rules", pool: "any", when: { state: "dignity-high" }, who: "A board game", kind: "scene", tag: "Uptight", art: S("boxes", undefined, "cobalt"),
    text: "You’ve been explaining the rules of a board game nobody wants to play for twenty minutes.",
    left: { label: "Let them cheat. Who cares.", fx: f(0, 6, -6, -14) },
    right: { label: "Start the explanation again", fx: f(0, -6, 6, 4) },
  },
  {
    id: "st_wipe", pool: "any", when: { state: "dignity-high" }, who: "The kitchen counter", kind: "scene", tag: "Uptight", art: S("plates", undefined, "cobalt"),
    text: "You’re wiping down the kitchen counter. Nobody asked. It isn’t your kitchen.",
    left: { label: "Put the cloth down and dance", fx: f(-4, 6, -6, -14) },
    right: { label: "Do the hob as well", fx: f(2, -6, 4, 4) },
  },

  /* ═════════════ SECOND CHANCES · rare, on a state’s very last card ═════════════ */
  {
    id: "save_wasted", pool: "arc", saveFor: "sobriety-low", who: "Your body", kind: "save", tag: "Second chance", art: S("speaker", undefined, "must"),
    text: "Something clicks. From somewhere deep inside, your body produces a second wind. You feel ready. You feel like dancing.",
    left: { label: "Ride the second wind", fx: f(0, 0, -8, -6), save: true },
    right: { label: "Let the night take you", fx: f(-4, 4, -4, -4) },
  },
  {
    id: "save_pariah", pool: "arc", saveFor: "cool-low", who: "Someone gorgeous", kind: "save", tag: "Second chance", art: P("hot_f"),
    text: "Someone genuinely gorgeous laughs at your terrible joke. Loudly. In front of everyone. The whole room recalculates.",
    left: { label: "Keep them laughing", fx: f(0, 0, 12, 0), save: true },
    right: { label: "Panic. Compliment their shoes.", fx: f(0, -4, 6, -4) },
  },
  {
    id: "save_sober", pool: "arc", saveFor: "sobriety-high", who: "Dana", kind: "save", tag: "Second chance", art: P("dana", { mood: "smirk", prop: "bottle" }),
    text: "Dana pulls you into the pantry. “I’ve been saving this for someone who needs it.” It’s a very good bottle.",
    left: { label: "Accept the pantry gin", fx: f(0, 4, -4, -8), save: true },
    right: { label: "Politely decline", fx: f(2, -4, 4, 4) },
  },
  {
    id: "save_cool", pool: "arc", saveFor: "cool-high", who: "Your mum", kind: "save", tag: "Second chance", art: S("phone", "mum"),
    text: "Your mum rings. It goes straight to speaker. She wants to know, in front of everyone, if you’ve eaten.",
    left: { label: "“Yes, Mum. I’ve eaten.”", fx: f(0, 0, 12, 4), save: true },
    right: { label: "Decline the call. Stay cool.", fx: f(0, 4, 6, -4) },
  },
  {
    id: "save_invincible", pool: "arc", saveFor: "anxiety-low", who: "A chair", kind: "save", tag: "Second chance", art: S("brain", "tilt", "brick"),
    text: "You fall off a chair. Nothing broken. Everything humbled. For a moment, lying there, you see your choices clearly.",
    left: { label: "Stay down a moment. Reflect.", fx: f(0, -4, 0, -8), save: true },
    right: { label: "Spring up: “MEANT THAT.”", fx: f(0, 6, -4, -6) },
  },
  {
    id: "save_spiral", pool: "arc", saveFor: "anxiety-high", who: "Kevin", kind: "save", tag: "Second chance", art: S("cat", undefined, "sky"),
    text: "Kevin the cat climbs onto your lap, turns round three times and purrs. The room gets very far away, in a good way.",
    left: { label: "Let Kevin do his work", fx: f(4, -4, 0, 4), save: true },
    right: { label: "Gently move Kevin", fx: f(0, 0, 4, 0) },
  },
  {
    id: "save_shameless", pool: "arc", saveFor: "dignity-low", who: "The garden", kind: "save", tag: "Second chance", art: S("bath", undefined, "teal"),
    text: "Somebody has fallen into the paddling pool in the garden. Everyone runs outside. Nobody will ever remember what you did.",
    left: { label: "Help fish them out", fx: f(0, -6, 0, 6), save: true },
    right: { label: "Film it", fx: f(0, 6, 0, -6) },
  },
  {
    id: "save_uptight", pool: "arc", saveFor: "dignity-high", who: "The speaker", kind: "save", tag: "Second chance", art: S("speaker", undefined, "rose"),
    text: "Your song comes on. The one you know every single move to. Your body takes over before your brain can object.",
    left: { label: "Let your body take over", fx: f(-8, 6, -4, 0), save: true },
    right: { label: "Sway politely", fx: f(0, -4, 4, 2) },
  },

  /* ═════════════ JUST FOR YOU · depending on who you came as ═════════════ */
  {
    id: "her_pockets", pool: 0, forYou: ["her"], who: "A stranger", kind: "guest", art: P("asker", { mood: "o", brows: "up" }),
    text: "Someone asks if your dress has pockets. It does. You’ve been waiting all night for someone to ask.",
    left: { label: "Demonstrate both pockets", fx: f(0, 10, -6, -4) },
    right: { label: "Just say “yes”, mysteriously", fx: f(0, 6, 4, 4) },
  },
  {
    id: "her_explain", pool: 1, forYou: ["her"], who: "A man", kind: "guest", art: P("founder", { mood: "smile" }),
    text: "A man is explaining your own job to you. He has the wrong job.",
    left: { label: "Let him finish. Then correct him.", fx: f(0, 8, 6, 6) },
    right: { label: "Nod. Save your energy.", fx: f(0, -6, -4, -4) },
  },
  {
    id: "her_summit", pool: 2, forYou: ["her"], who: "The bathroom", kind: "scene", art: S("mirror", undefined, "rose"),
    text: "The bathroom summit: four women, one bathroom, a full review of the party so far. You have the floor.",
    left: { label: "Review everyone, ruthlessly", fx: f(0, 10, -6, -8) },
    right: { label: "Say something nice about everyone", fx: f(0, -4, 4, 8) },
  },
  {
    id: "him_match", pool: 0, forYou: ["him"], who: "A man", kind: "guest", art: P("vest", { mood: "grin" }),
    text: "Someone wants to know if you saw the match. You didn’t. He tells you all of it anyway.",
    left: { label: "React to every goal", fx: f(0, 6, -4, -6) },
    right: { label: "“I don’t really follow it.”", fx: f(0, -6, 5, 6) },
  },
  {
    id: "him_shirt", pool: 1, forYou: ["him"], who: "A man in your shirt", kind: "guest", art: P("founder", { mood: "flat" }),
    text: "A man has your exact shirt on. You’ve both noticed. Neither of you has said anything.",
    left: { label: "Ask for a photo together", fx: f(0, 8, -6, -6) },
    right: { label: "Keep your jacket on all night", fx: f(0, -6, 6, 4) },
  },
  {
    id: "him_lift", pool: 2, forYou: ["him"], who: "The garden", kind: "scene", art: S("moon", undefined, "moss"),
    text: "The lads in the garden are trying to lift the barbecue. For no reason. They’re looking at you.",
    left: { label: "Lift with your legs", fx: f(0, 10, -6, -8) },
    right: { label: "Supervise from the step", fx: f(0, -6, 4, 6) },
  },
  {
    id: "them_stars", pool: 1, forYou: ["them"], who: "A stranger", kind: "guest", art: P("asker", { mood: "grin" }),
    text: "Someone asks your star sign, then tells you what you’re like. They’re about forty per cent right.",
    left: { label: "Tell them theirs, wrongly, with confidence", fx: f(0, 8, -4, -6) },
    right: { label: "Nod along", fx: f(0, -5, 4, 4) },
  },
  {
    id: "them_giving", pool: 2, forYou: ["them"], who: "A stranger", kind: "guest", art: P("nice", { mood: "o" }),
    text: "A stranger tells you your outfit is “giving”. They don’t say what it’s giving. You don’t ask.",
    left: { label: "“Thank you. It is.”", fx: f(0, 10, -4, -4) },
    right: { label: "Ask what it’s giving", fx: f(0, -6, 6, 4) },
  },

  /* ═════════════ 6 AM · DAWN PATROL, MORE ═════════════ */
  {
    id: "dawn_birds", pool: 4, when: { maxMinutes: 630 }, who: "The garden", kind: "scene", art: S("sunrise", undefined, "sky"),
    text: "The dawn chorus has started. One bird in particular seems to have a personal problem with you.",
    left: { label: "Shout back at the bird", fx: f(0, 6, -4, -8) },
    right: { label: "Close the window. Respect the bird.", fx: f(2, -4, 4, 4) },
  },
  {
    id: "dawn_curtains", pool: 4, who: "Dana", kind: "host", art: P("dana", { mood: "flat", prop: "gown" }),
    text: "Dana opens the curtains. The light comes in like a police raid. Everyone hisses.",
    left: { label: "Hiss the loudest", fx: f(0, 6, -4, -6) },
    right: { label: "Help her open the rest", fx: f(3, -4, 2, 6) },
  },
  {
    id: "dawn_toast", pool: 4, who: "The toaster", kind: "scene", art: S("toaster", undefined, "sand"),
    text: "There are two slices of bread left and six of you. The toaster knows. The toaster has always known.",
    left: { label: "Toast them both. For yourself.", fx: f(4, 4, 4, -8) },
    right: { label: "Cut them into soldiers. Share.", fx: f(2, -2, -4, 6) },
  },
  {
    id: "dawn_jog", pool: 4, when: { minMinutes: 570 }, who: "Outside", kind: "guest", art: P("nice", { mood: "smile" }),
    text: "A jogger runs past the front window and waves at you. They have been up for one hour. You have been up for twenty-two.",
    left: { label: "Wave back, like a fellow athlete", fx: f(0, 6, -4, -4) },
    right: { label: "Draw the curtains on them", fx: f(0, -4, 4, 2) },
  },
  {
    id: "dawn_shoes", pool: 4, who: "The hall", kind: "scene", art: S("sock", undefined, "sky"),
    text: "The shoe pile in the hall has become a sort of lucky dip. Someone has gone home in your left trainer.",
    left: { label: "Take whatever fits", fx: f(0, -4, -6, -6) },
    right: { label: "Start a proper search", fx: f(2, -4, 6, 6) },
  },
  {
    id: "dawn_group", pool: 4, who: "Your phone", kind: "phone", art: S("phone", "dots"),
    text: "The group chat is waking up. Someone who went home at midnight wants “a full debrief”.",
    left: { label: "Send them every detail", fx: f(0, 6, -4, -8) },
    right: { label: "“You had to be there.”", fx: f(0, 8, 4, 4) },
  },

  /* ═════════════ 8 AM · THE FRY-UP ═════════════ */
  {
    id: "fry_bacon", pool: 5, who: "The kitchen", kind: "scene", art: S("plates", "eggs", "tang"),
    text: "Someone has found bacon. Nobody knows whose it is. The whole house has followed the smell into the kitchen.",
    left: { label: "Take charge of the pan", fx: f(4, 8, 4, 4) },
    right: { label: "Hover, plate in hand", fx: f(2, -4, -4, -4) },
  },
  {
    id: "fry_beans", pool: 5, who: "Dana", kind: "host", art: P("dana", { mood: "smile", prop: "gown" }),
    text: "Dana asks if beans should touch the eggs. The kitchen goes quiet. This is how wars start.",
    left: { label: "“Beans go everywhere.”", fx: f(0, 6, 6, -4) },
    right: { label: "“Separate. Always separate.”", fx: f(0, -2, 4, 6) },
  },
  {
    id: "fry_sauce", pool: 5, who: "The table", kind: "scene", art: S("bottles", undefined, "brick"),
    text: "There are two bottles on the table: red sauce and brown sauce. Somebody asks which one you are, as a person.",
    left: { label: "Red. Obviously.", fx: f(0, 4, -4, 2) },
    right: { label: "Brown, and proud of it", fx: f(0, 6, 4, -2) },
  },
  {
    id: "fry_mum", pool: 5, who: "Your phone", kind: "phone", art: S("phone", "mum"),
    text: "Your mum has texted: “Good party?” It’s eight in the morning. She knows. She’s always known.",
    left: { label: "“Lovely. Home early.”", fx: f(0, -2, 8, 6) },
    right: { label: "Send her a selfie, as is", fx: f(0, 6, -4, -8) },
  },
  {
    id: "fry_sunnies", pool: 5, who: "The garden", kind: "scene", art: S("sunrise", undefined, "must"),
    text: "It’s sunny in the garden now. Four of you are lying on the lawn in sunglasses, like lizards on a rock.",
    left: { label: "Join the lizards", fx: f(4, 6, -6, -2) },
    right: { label: "Stay inside. Fear the sun.", fx: f(2, -6, 4, 4) },
  },
  {
    id: "fry_washup", pool: 5, who: "The sink", kind: "scene", art: S("cups", undefined, "sky"),
    text: "The washing-up has become a sort of sculpture. Someone has to start. Everyone is looking at the sink and not at each other.",
    left: { label: "Roll your sleeves up", fx: f(4, -4, -4, 10) },
    right: { label: "Suggest everyone just “leaves it to soak”", fx: f(0, 6, 4, -6) },
  },
  {
    id: "fry_neighbour", pool: 5, who: "Over the fence", kind: "guest", art: P("neighbor", { mood: "flat" }),
    text: "The neighbour is washing his car. He looks over the fence at you, then at the garden, then back at you.",
    left: { label: "“Morning!” Cheerfully.", fx: f(0, 6, 4, -2) },
    right: { label: "Offer him a bacon sandwich", fx: f(0, 2, -4, 8) },
  },
  {
    id: "fry_photos", pool: 5, who: "Your phone", kind: "phone", art: S("phone", "camera"),
    text: "You’ve found 214 photos from last night on your phone. Forty of them are of the same lamp.",
    left: { label: "Post the best lamp", fx: f(0, 8, -4, -6) },
    right: { label: "Delete them all, unseen", fx: f(0, -4, 6, 6) },
  },
  {
    id: "fry_teapot", pool: 5, who: "The kettle", kind: "scene", art: S("cups", "coffee", "sand"),
    text: "Someone has made a pot of tea for the room. It’s the strongest tea you have ever seen. A spoon could stand up in it.",
    left: { label: "Two sugars. Brave it.", fx: f(6, 2, -6, 2) },
    right: { label: "Ask for a splash of something in it", fx: f(-6, 4, -4, -6) },
  },
  {
    id: "fry_leave", pool: 5, who: "The front door", kind: "scene", art: S("sunrise", undefined, "tang"),
    weight: 2,
    text: "The fry-up is gone. People are starting to drift off home with plates of leftovers. The door is right there.",
    left: { label: "Walk home, full and undefeated", fx: f(5, 10, -10, 5), end: "dawn", flag: "lateleave" },
    right: { label: "One more cup of tea", fx: f(4, -4, 4, -2) },
  },

  /* ═════════════ 10 AM · HAIR OF THE DOG ═════════════ */
  {
    id: "dog_bloody", pool: 6, who: "Dana", kind: "host", art: P("dana", { mood: "smirk", prop: "bottle" }),
    text: "Dana is making Bloody Marys. “Hair of the dog,” she says, adding far too much Tabasco.",
    left: { label: "Make mine a double", fx: f(-10, 8, -6, -6) },
    right: { label: "Just the tomato juice, please", fx: f(6, -4, 4, 6) },
  },
  {
    id: "dog_brunch", pool: 6, who: "The group chat", kind: "phone", art: S("phone", "reply"),
    text: "Somebody has suggested “going on to brunch”. Half the party is now putting shoes on. Not necessarily their own.",
    left: { label: "Brunch. Absolutely.", fx: f(-4, 8, -4, -4) },
    right: { label: "Brunch is a trap", fx: f(4, -4, 6, 4) },
  },
  {
    id: "dog_hoover", pool: 6, who: "The hoover", kind: "scene", art: S("rug", undefined, "sky"),
    text: "Somebody is hoovering. It’s the loudest noise ever made. Every head in the house turns towards it in pain.",
    left: { label: "Take the hoover off them", fx: f(4, -2, 4, 8) },
    right: { label: "Lie on the floor and let it pass", fx: f(0, -4, -6, -8) },
  },
  {
    id: "dog_kevin", pool: 6, who: "Kevin", kind: "scene", tag: "Cat", art: S("cat", undefined, "must"),
    text: "Kevin the cat has found the sunniest spot in the house. It’s on your coat. He will not be moving.",
    left: { label: "Lie down next to Kevin", fx: f(4, 4, -8, -2) },
    right: { label: "Gently negotiate for the coat", fx: f(0, -2, 6, 4) },
  },
  {
    id: "dog_quiz", pool: 6, who: "The sofa", kind: "scene", art: S("couch", undefined, "teal"),
    text: "The survivors have put a quiz show on. You know none of the answers. You’re shouting them anyway.",
    left: { label: "Shout louder", fx: f(0, 6, -4, -6) },
    right: { label: "Get one right, quietly, and say nothing", fx: f(0, 8, 4, 4) },
  },
  {
    id: "dog_list", pool: 6, who: "Dana", kind: "host", art: P("dana", { mood: "flat", brows: "worried" }),
    text: "Dana is writing a list of everything that’s broken. It’s a long list. You can see your handwriting on one of the items.",
    left: { label: "Confess to item four", fx: f(0, -4, 6, 10) },
    right: { label: "Offer to help write the list", fx: f(0, 2, -4, -6) },
  },
  {
    id: "dog_ice", pool: 6, who: "The freezer", kind: "scene", art: S("fridge", undefined, "sky"),
    text: "You’ve found a bag of frozen peas. It is the most beautiful thing you’ve ever held against your forehead.",
    left: { label: "Peas on the forehead. Eyes closed.", fx: f(4, -6, -8, -2) },
    right: { label: "Share the peas around", fx: f(2, 4, 2, 4) },
  },
  {
    id: "dog_dj", pool: 6, who: "The speaker", kind: "scene", art: S("speaker", undefined, "sky"),
    text: "Someone has put on a playlist called “Sunday Morning Recovery”. It’s just whale noises.",
    left: { label: "Embrace the whales", fx: f(2, -4, -8, 2) },
    right: { label: "Put the party playlist back on", fx: f(-4, 6, 4, -6) },
  },
  {
    id: "dog_leave", pool: 6, who: "The front door", kind: "scene", art: S("sunrise", undefined, "must"),
    weight: 2,
    text: "It’s nearly lunchtime. Dana says you’re welcome to stay, in the voice of a woman who would like her house back.",
    left: { label: "Take the hint. Walk home.", fx: f(5, 10, -10, 5), end: "dawn", flag: "lateleave" },
    right: { label: "Ask what’s for lunch", fx: f(0, 4, 6, -8) },
  },
];

export const CARD_BY_ID: Record<string, Card> = Object.fromEntries(DECK.map((c) => [c.id, c]));
