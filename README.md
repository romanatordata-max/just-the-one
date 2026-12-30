# Just the One

A swipe-to-decide house party survival game. It's 9 PM, you said you'd be home by eleven. Four meters (Sobriety, Coolness, Anxiety, Dignity) drift through the night. Push one to either end and you tip into a state (Wasted, Spiralling, Insufferably cool…) with its own cards; two at once, or four cards in one, and the night is over. Everything you find goes in your scrapbook.

A game by [David Roman](https://david-roman-portfolio.vercel.app).

## How it plays

- Every party is a fresh shuffle: play as many as you like. Each night ends in a newspaper obituary you can share.
- Each party is one occasion, with its own cards: Dana's 30th, her housewarming, Jess's leaving do or Dana and Leon's engagement all year, plus Christmas and New Year's Eve in December. The house on the title screen is decorated by month.
- Rare surprises (about one run in thirty), a talking pet (about one in a hundred) and four ways to leave on your own terms.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # single-file build in dist/index.html
```

## Deploy

Vercel picks this up as a Vite project: build command `npm run build`, output directory `dist`.

## Where things live

| Path | What |
|---|---|
| `src/game/deck.ts` | every card: text, choices, effects, follow-up arcs, Christmas pack, dawn, inner voice |
| `src/game/engine.ts` | phases, pacing, drift, card draw, endings |
| `src/game/oracle.ts` | the very rare talking pet (about 1 run in 100) |
| `src/game/obits.ts` | end-of-night obituaries and "survived by" lines |
| `src/game/states.ts` | states: what happens when a meter hits either end |
| `src/game/score.ts` | The Morning After’s rating: points and stars for each night |
| `src/game/scrapbook.ts` | the scrapbook: stories, endings, states, rare moments, occasions |
| `src/game/themes.ts` | the occasions, their names and which months they run |
| `src/game/daily.ts` | share text |
| `src/components/` | UI: game screens, card swiping, HUD, art, the house |

## Play data

The live site asks once whether players will share anonymous play data, and sends nothing unless they say yes. Events go to the PostHog project shared with David's other games, through `/ingest` on this site (see `vercel.json`). Screen recording is off.
What players are told is the privacy notice, `Privacy` in `src/components/Game.tsx`. Update it if you change what's sent, move off PostHog's free plan (which keeps events for a year), or change the contact address.

## Who you are

First play asks "Who's going to Dana's?" (Her / Him / Them) and "And you're into…" (Men / Women / Anyone), saved and changeable from the home screen.
Your crowd mirrors you (Kyle/Kayleigh, Gareth/Gemma, Desmond/Delia, Marcus/Marcia, Bev/Bez, the vest, the founder); with Them it's random each night.
Sam and the gorgeous stranger follow who you're into. The "Dave" joke becomes Debs or Dee. A few cards are only for Her, Him or Them. See `src/game/cast.ts`.

## Second chances

On a state's very last card there's a 25% chance (once a night) of a save card: take it and the meter snaps back to safe ground (+250 pts, new scrapbook section).
Roughly one night in nine sees one.
