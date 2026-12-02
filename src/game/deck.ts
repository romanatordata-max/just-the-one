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
    id: "arrive", pool: 0, who: "The doorstep", kind: "scene", art: S("door"),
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
    text: "A stranger hands you a drink he made himself. It’s the color of a swimming pool.",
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
    left: { label: "“I’m in.”", fx: f(-25, 12, -6, -6), flag: "kyle", then: [then("kyle_buddy", 3, 5)] },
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
    left: { label: "Honour the bond", fx: f(-28, 10, -9, 0), then: [then("kyle_cry", 4, 7)] },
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
    id: "uber_check", pool: 1, starter: true, who: "Your phone", kind: "phone", art: S("phone", "x1.2"),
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
    id: "birthday", pool: 3, who: "The kitchen", kind: "scene", art: S("crowd", undefined, "night"),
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
    left: { label: "“Constantly.” Sit down.", fx: f(-4, -5, -14, -6) },
    right: { label: "“I’m mostly snacks right now.”", fx: f(0, 7, 4, 4) },
  },
  {
    id: "magnets", pool: 3, who: "The fridge", kind: "scene", art: S("fridge", "magnets", "night"),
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
    id: "firstbus", pool: 4, who: "Your phone", kind: "phone", art: S("phone", "bus"),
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
    id: "recycling", pool: 4, who: "The recycling", kind: "scene", art: S("bottles", "empty"),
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
    id: "doorstep", pool: 4, who: "A stranger", kind: "guest", art: P("nice", { mood: "o" }),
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
    when: { minMinutes: 570 }, weight: 3,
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
    id: "xmas_carols", pool: 3, theme: "xmas", who: "The front door", kind: "scene", art: S("door", "carols", "night"),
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
];

export const CARD_BY_ID: Record<string, Card> = Object.fromEntries(DECK.map((c) => [c.id, c]));
