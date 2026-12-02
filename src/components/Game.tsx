import { useCallback, useEffect, useRef, useState } from "react";
import { choose, clockParts, directionOf, driftArrows, fmtClock, fmtDuration, newRun, phaseAt, PHASES, previewOf } from "../game/engine";
import type { RunState } from "../game/engine";
import { buildObit, ENDS } from "../game/obits";
import { loadDaily, partyNumber, saveDaily, seededRng, shareOut, shareText, themeFor, todayKey, visionLine } from "../game/daily";
import type { DailyResult } from "../game/daily";
import { STATS } from "../game/types";
import type { Card, Kind, Side } from "../game/types";
import { Art, C, toneOf } from "./Art";
import { Hud, STAT_ICON } from "./Hud";
import { House } from "./House";
import { track } from "../analytics";
import { SwipeCard } from "./SwipeCard";
import type { SwipeHandle } from "./SwipeCard";

/* ───────────── personal best (minutes survived past 9:00 PM) ───────────── */

const BEST_KEY = "staying-for-one.best-minutes";

function loadBest(): number {
  try {
    const v = Number(window.localStorage.getItem(BEST_KEY));
    return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
  } catch {
    return 0;
  }
}

function saveBest(minutes: number) {
  try {
    window.localStorage.setItem(BEST_KEY, String(minutes));
  } catch {
    /* storage unavailable (private mode): the run still counts for this session */
  }
}

/* ───────────── colour-coded card tags ───────────── */

const KIND: Record<Kind, { label: string; color: string }> = {
  host: { label: "Host", color: C.must },
  guest: { label: "Guest", color: C.sky },
  scene: { label: "Situation", color: C.sand },
  phone: { label: "Phone", color: "#AEB8FF" },
  brain: { label: "Inner voice", color: C.tang },
  oracle: { label: "A vision", color: "#FFD86B" },
};

/* ───────────── how to play: shown once, as the first card ───────────── */

const HOWTO_KEY = "just-the-one.seen-howto";

function seenHowto(): boolean {
  try {
    return window.localStorage.getItem(HOWTO_KEY) === "1";
  } catch {
    return false;
  }
}

function markHowto() {
  try {
    window.localStorage.setItem(HOWTO_KEY, "1");
  } catch {
    /* fine: they'll just see it again next time */
  }
}

const HOWTO_CARD: Card = {
  id: "howto",
  pool: "arc",
  who: "How to play",
  kind: "scene",
  art: { s: "door", tone: "sand" },
  text: "",
  left: { label: "Got it", fx: {} },
  right: { label: "Let’s go", fx: {} },
};

function HowTo() {
  return (
    <div className="howto">
      <p className="howto-head">Keep all four in the middle</p>
      <ul className="howto-list">
        {STATS.map((k) => (
          <li key={k}>
            <span className="howto-icon">{STAT_ICON[k]}</span>
            <span className="howto-name">{ENDS[k].label}</span>
            <span className="howto-ends">
              <span>{ENDS[k].low}</span>
              <i className="mini-track" aria-hidden="true" />
              <span>{ENDS[k].high}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="howto-foot">
        Hit either end of any meter and your night is over. They drift on their own, so doing nothing is a decision too.
      </p>
      <p className="howto-swipe">Swipe to see each choice. Swipe this card away to start.</p>
    </div>
  );
}

/** Counts the clock up to its new time instead of snapping. */
function useTween(target: number, ms = 480): number {
  const [value, setValue] = useState(target);
  const current = useRef(target);
  useEffect(() => {
    const from = current.current;
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (target <= from || still) {
      current.current = target;
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const v = Math.round(from + (target - from) * (1 - Math.pow(1 - k, 3)));
      current.current = v;
      setValue(v);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

/* ───────────── pieces ───────────── */

type Mode = "daily" | "free";

function ShareButton({ text, className, label = "Share", where }: { text: () => string; className: string; label?: string; where: string }) {
  const [note, setNote] = useState<string | null>(null);
  useEffect(() => {
    if (!note) return;
    const t = window.setTimeout(() => setNote(null), 1800);
    return () => window.clearTimeout(t);
  }, [note]);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        const how = await shareOut(text());
        track("share_clicked", { where, result: how });
        if (how === "copied") setNote("Copied!");
        else if (how === "failed") setNote("Couldn’t share");
      }}
    >
      <span aria-live="polite">{note ?? label}</span>
    </button>
  );
}

interface ChoiceProps {
  side: Side;
  label: string;
  active: boolean;
  disabled: boolean;
  onPick: (side: Side) => void;
  onHover: (side: Side | null) => void;
}

function ChoiceButton({ side, label, active, disabled, onPick, onHover }: ChoiceProps) {
  return (
    <button
      type="button"
      className="choice"
      data-side={side}
      data-active={active || undefined}
      disabled={disabled}
      aria-keyshortcuts={side === "left" ? "ArrowLeft" : "ArrowRight"}
      onClick={() => onPick(side)}
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover(side)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onHover(null)}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && onHover(side)}
      onBlur={() => onHover(null)}
    >
      <svg className="choice-arrow" viewBox="0 0 20 20" aria-hidden="true">
        <path
          d={side === "left" ? "M12.5 4l-6 6 6 6" : "M7.5 4l6 6-6 6"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>{label}</span>
    </button>
  );
}

interface TitleProps {
  xmas: boolean;
  best: number;
  party: number;
  daily: DailyResult | null;
  onStart: (mode: Mode) => void;
}

/** How long the door takes to swing open, then how long the screen takes to fade. */
const DOOR_MS = 750;
const FADE_MS = 900;

function Title({ xmas, best, party, daily, onStart }: TitleProps) {
  const [phase, setPhase] = useState<"idle" | "door" | "fade">("idle");
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const go = () => {
    if (phase !== "idle") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      onStart("daily");
      return;
    }
    setPhase("door");
    timers.current.push(
      window.setTimeout(() => setPhase("fade"), DOOR_MS),
      window.setTimeout(() => onStart("daily"), DOOR_MS + FADE_MS),
    );
  };

  return (
    <div className="screen title" data-leaving={phase === "fade" || undefined}>
      <p className="eyebrow">A house party survival game</p>
      <h1 className="logo">
        Just
        <br />
        <em>the</em> One
      </h1>
      <p className="lede">
        {xmas ? "9 PM, Dana’s Christmas party." : "9 PM, Dana’s place."} You said you’d be home by eleven.
      </p>

      <House xmas={xmas} open={phase !== "idle"} />

      <div className="title-foot">
        {daily ? (
          <p className="best-line">
            Party #{party}: you left at <b>{fmtClock(daily.minutes)}</b> · {daily.state}.{" "}
            <ShareButton
              where="home"
              className="link-btn"
              label="Share"
              text={() =>
                shareText({ daily: party, ending: daily, state: daily.state, headline: daily.headline, vision: daily.vision })
              }
            />
          </p>
        ) : (
          <p className="best-line">
            {best > 0 ? (
              <>
                Personal best: stayed until <b>{fmtClock(best)}</b>
              </>
            ) : (
              "A new party every night."
            )}
          </p>
        )}
        <button type="button" className="cta" onClick={go} disabled={phase !== "idle"}>
          Go on then
        </button>
        <a className="credit" href="https://david-roman-portfolio.vercel.app" target="_blank" rel="noopener">
          A game by David Roman
        </a>
      </div>
    </div>
  );
}

interface OverProps {
  run: RunState;
  best: number;
  priorBest: number;
  party: number | null;
  onAgain: () => void;
}

function Over({ run, best, priorBest, party, onAgain }: OverProps) {
  const end = run.over;
  if (!end) return null;
  const time = fmtClock(end.minutes);
  const obit = buildObit(end, time);
  const record = end.minutes > priorBest;
  // Labels that already quote someone ("“Heyyy… buddy.”") or contain a quote keep their own marks.
  const decision = /[“"]/.test(end.lastChoice) ? end.lastChoice : `“${end.lastChoice}”`;
  return (
    <div className="over" role="dialog" aria-modal="true" aria-labelledby="obit-head">
      <article className="clip">
        <header className="masthead">
          <span>The Morning After</span>
          <span>{party ? `Party #${party}` : "Obituaries"}</span>
        </header>
        {record && <div className="record-stamp">New personal best</div>}

        <div className="obit-top">
          <div>
            <p className="obit-state">{obit.state}</p>
            <h2 id="obit-head" className="obit-head">
              {obit.headline}
            </h2>
          </div>
          <div className="obit-photo" style={{ background: C[toneOf(obit.art)] }} aria-hidden="true">
            <Art art={obit.art} />
          </div>
        </div>

        <dl className="figures">
          <div>
            <dt>Survived until</dt>
            <dd>
              <b>{time}</b>
              <span>
                {fmtDuration(end.minutes)} · {end.turns} {end.turns === 1 ? "decision" : "decisions"}
              </span>
            </dd>
          </div>
          <div>
            <dt>Personal best</dt>
            <dd>
              <b>{fmtClock(best)}</b>
              <span>{record ? "That was tonight" : `${fmtDuration(best)} at the party`}</span>
            </dd>
          </div>
        </dl>

        <p className="obit-body">{obit.body}</p>
        <ul className="obit-facts">
          <li>
            <b>Cause</b>
            {obit.cause}
          </li>
          <li>
            <b>Final decision</b>
            {decision}
          </li>
          <li>
            <b>Survived by</b>
            {obit.survivedBy}
          </li>
        </ul>

        <div className="cta-row">
          <ShareButton
            where="obituary"
            className="cta cta-line"
            text={() =>
              shareText({ daily: party, ending: end, state: obit.state, headline: obit.headline, vision: visionLine(end.flags) })
            }
          />
          <button type="button" className="cta cta-ink" onClick={onAgain}>
            {party ? "Free play" : "Play again"}
          </button>
        </div>
      </article>
    </div>
  );
}

/* ───────────── the game ───────────── */

type Screen = "title" | "play" | "over";

export default function Game() {
  const [screen, setScreen] = useState<Screen>("title");
  const [run, setRun] = useState<RunState>(() => newRun());
  const [best, setBest] = useState<number>(loadBest);
  const [priorBest, setPriorBest] = useState(0);
  const [drag, setDrag] = useState<Side | null>(null);
  const [hover, setHover] = useState<Side | null>(null);
  const [howto, setHowto] = useState(false);
  const [banner, setBanner] = useState<{ phase: number; key: number } | null>(null);
  const runRef = useRef(run);
  const rngRef = useRef<() => number>(Math.random);
  const [mode, setMode] = useState<Mode>("free");
  const [dayKey, setDayKey] = useState(todayKey);
  const [daily, setDaily] = useState<DailyResult | null>(() => loadDaily(todayKey()));
  const party = partyNumber(dayKey);
  const cardRef = useRef<SwipeHandle>(null);
  const modeRef = useRef<Mode>("free");
  const dayKeyRef = useRef("");

  const start = useCallback((how: Mode) => {
    const key = todayKey();
    setDayKey(key);
    const done = loadDaily(key);
    setDaily(done);
    const m: Mode = how === "daily" && !done ? "daily" : "free";
    rngRef.current = m === "daily" ? seededRng(`staying-for-one:${key}`) : Math.random;
    setMode(m);
    modeRef.current = m;
    dayKeyRef.current = key;
    const fresh = newRun(rngRef.current, themeFor(key));
    runRef.current = fresh;
    setRun(fresh);
    setPriorBest(loadBest());
    setDrag(null);
    setHover(null);
    setBanner(null);
    setHowto(!seenHowto());
    setScreen("play");
    track("run_started", { mode: m, daily: m === "daily", theme: themeFor(key) ?? "none", party: partyNumber(key), first_time: !seenHowto() });
  }, []);

  const commit = useCallback((side: Side) => {
    const cur = runRef.current;
    if (cur.over) return;
    const next = choose(cur, side, rngRef.current);
    runRef.current = next;
    setRun(next);
    setDrag(null);
    if (next.card.kind === "oracle" && cur.card.kind !== "oracle") {
      track("oracle_seen", { animal: next.card.who, prophecy: next.pendingVision?.id ?? null, turn: next.turn, mode: modeRef.current });
    }
    for (const f of ["blessed", "defied"]) {
      if (next.flags.includes(f) && !cur.flags.includes(f)) track("prophecy_resolved", { kept: f === "blessed", card: cur.card.id });
    }
    if (next.over) {
      const o = next.over;
      const ob = buildObit(o, fmtClock(o.minutes));
      track("run_ended", {
        mode: modeRef.current,
        daily: modeRef.current === "daily",
        ending: ob.state,
        stat: o.stat,
        end: o.end,
        special: o.special ?? null,
        minutes: o.minutes,
        left_at: fmtClock(o.minutes),
        phase: PHASES[phaseAt(o.minutes)].name,
        turns: o.turns,
        last_card: cur.card.id,
        new_best: o.minutes > loadBest(),
        oracle: o.flags.includes("oracle_cat") || o.flags.includes("oracle_dog"),
        blessed: o.flags.includes("blessed"),
        theme: next.theme ?? "none",
      });
      if (next.over.minutes > loadBest()) saveBest(next.over.minutes);
      if (modeRef.current === "daily") {
        const key = dayKeyRef.current;
        const ob = buildObit(next.over, fmtClock(next.over.minutes));
        const res: DailyResult = {
          key,
          minutes: next.over.minutes,
          turns: next.over.turns,
          state: ob.state,
          headline: ob.headline,
          vision: visionLine(next.over.flags),
        };
        if (!loadDaily(key)) saveDaily(res);
        setDaily(res);
      }
      setBest((b) => Math.max(b, next.over ? next.over.minutes : 0));
    } else if (phaseAt(next.minutes) !== phaseAt(cur.minutes)) {
      setBanner({ phase: phaseAt(next.minutes), key: next.turn });
      track("phase_reached", { phase: PHASES[phaseAt(next.minutes)].name, turn: next.turn, mode: modeRef.current });
    }
  }, []);

  const pick = useCallback((side: Side) => cardRef.current?.fling(side), []);

  const finishHowto = useCallback(() => {
    track("howto_dismissed");
    markHowto();
    setHowto(false);
    setHover(null);
  }, []);

  // When a meter hits an end: let it land, name the fail state, then open the obituary.
  const ended = run.over !== null;
  useEffect(() => {
    if (screen !== "play" || !ended) return;
    const t = window.setTimeout(() => setScreen("over"), 1200);
    return () => window.clearTimeout(t);
  }, [screen, ended]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (screen === "play") {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          cardRef.current?.fling("left");
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          cardRef.current?.fling("right");
        }
      } else if ((e.key === "Enter" || e.key === " ") && !(e.target instanceof HTMLButtonElement)) {
        e.preventDefault();
        start(screen === "title" ? "daily" : "free");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screen, start]);

  const phase = phaseAt(run.minutes);
  const card = howto ? HOWTO_CARD : run.card;
  const kind = KIND[card.kind];
  const foretold = !howto && !ended && run.prophecy?.id === card.id;
  const active: Side | null = ended || howto ? null : (drag ?? hover);
  const dots = active ? previewOf(run, active) : null;
  const dirs = active ? directionOf(run, active) : null;
  const clock = clockParts(useTween(run.minutes));
  const fail = run.over ? buildObit(run.over, fmtClock(run.over.minutes)) : null;

  return (
    <main className="stage">
      <div className="phone" data-phase={screen === "title" ? 0 : phase}>
        <div className="glow" aria-hidden="true" />

        {screen === "title" && <Title xmas={themeFor(dayKey) === "xmas"} best={best} party={party} daily={daily} onStart={start} />}

        {screen !== "title" && (
          <div className="screen play" aria-hidden={screen === "over" || undefined}>
            <Hud stats={run.stats} dots={dots} dirs={dirs} drift={driftArrows(run)} />

            <div className="clock-row">
              <div className="clock" role="timer" aria-label={`Time: ${fmtClock(run.minutes)}`}>
                <span>
                  {clock.h}:{clock.mm}
                </span>
                <span className="clock-side">
                  {run.turn > 0 && (
                    <span key={run.turn} className="clock-gap" aria-hidden="true">
                      +{run.lastGap} min
                    </span>
                  )}
                  <span className="clock-ap">{clock.ap}</span>
                </span>
              </div>
              <div className="phase">
                <div className="phase-name">{PHASES[phase].name}</div>
                {mode === "free" && best > 0 && <div className="phase-best">Best {fmtClock(best)}</div>}
              </div>
            </div>

            <div className="prompt" aria-live="polite" data-vision={card.kind === "oracle" || foretold || undefined}>
              <div className="kicker">
                <span className="tag" style={{ background: howto ? "var(--paper)" : foretold ? "#FFD86B" : kind.color }}>
                  {howto ? "First time?" : foretold ? "Foretold" : (card.tag ?? kind.label)}
                </span>
                <span className="who">{howto ? "How to play" : card.who}</span>
              </div>
              <p key={howto ? "howto" : run.turn} className="prompt-text">
                {howto ? "Four meters. One night. Make it to morning." : card.text}
              </p>
            </div>

            <div className="card-zone">
              <div className="card-wrap">
                <div className="card-back" aria-hidden="true" />
                {howto && (
                  <SwipeCard
                    key="howto"
                    ref={cardRef}
                    card={HOWTO_CARD}
                    hover={null}
                    onLean={() => {}}
                    onCommit={finishHowto}
                    className="card-howto"
                  >
                    <HowTo />
                  </SwipeCard>
                )}
                {!ended && !howto && (
                  <SwipeCard key={run.turn} ref={cardRef} card={card} hover={hover} onLean={setDrag} onCommit={commit} />
                )}
                {!ended && !howto && run.turn === 0 && !active && (
                  <div className="card-hint" aria-hidden="true">
                    Swipe the card left or right
                  </div>
                )}
                {fail && (
                  <div className="fail-flash" role="status">
                    <span>{fail.state}</span>
                    <small>{fail.cause}</small>
                  </div>
                )}
              </div>
              {run.note && !ended && (
                <div key={`note-${run.turn}`} className="banner banner-note" role="status">
                  <b>{run.note}</b>
                </div>
              )}
              {banner && !ended && !run.note && (
                <div key={banner.key} className="banner" role="status">
                  <b>
                    {PHASES[banner.phase].hour} · {PHASES[banner.phase].name}
                  </b>
                  <span>{PHASES[banner.phase].line}</span>
                </div>
              )}
            </div>

            <div className="choices sr-only">
              <ChoiceButton
                side="left"
                label={card.left.label}
                active={active === "left"}
                disabled={ended}
                onPick={pick}
                onHover={setHover}
              />
              <ChoiceButton
                side="right"
                label={card.right.label}
                active={active === "right"}
                disabled={ended}
                onPick={pick}
                onHover={setHover}
              />
            </div>
          </div>
        )}

        {screen === "over" && <Over run={run} best={best} priorBest={priorBest} party={mode === "daily" ? party : null} onAgain={() => start("free")} />}
      </div>
      <p className="desk-hint">Drag the card, or use the left and right arrow keys.</p>
    </main>
  );
}
