# Just the One

A swipe-to-decide house party survival game. It's 9 PM, you said you'd be home by eleven. Keep four meters (Sobriety, Coolness, Anxiety, Dignity) away from both ends and see how late you can last.

A game by [David Roman](https://david-roman-portfolio.vercel.app).

## Modes

- **Tonight's party**: one seeded party per day, the same for everyone, one go. Result shares as a newspaper obituary.
- **Free play**: unlimited parties after that.
- December is Dana's Christmas party (extra themed cards).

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
| `src/game/daily.ts` | daily seed, Christmas theme, share text |
| `src/components/` | UI: game screens, card swiping, HUD, art, the house |
