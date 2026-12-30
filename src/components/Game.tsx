import { useCallback, useEffect, useRef, useState } from "react";
import { choose, clockParts, directionOf, fmtClock, fmtDuration, newRun, phaseAt, PHASES, previewOf } from "../game/engine";
import type { RunState } from "../game/engine";
import { buildObit, ENDS } from "../game/obits";
import { shareOut, shareText, visionLine } from "../game/daily";
import { pickTheme, THEMES } from "../game/themes";
import { STATE_INFO, STATE_LIMIT, stateKey } from "../game/states";
import { found, fromRun, loadBook, record, SECTIONS, total } from "../game/scrapbook";
import { scoreRun, starString } from "../game/score";
import { castCard, castText } from "../game/cast";
import type { Cast, Into, Profile, Pronoun } from "../game/cast";
import { STATS } from "../game/types";
import type { Card, Kind, Side } from "../game/types";
import { Art, C, toneOf } from "./Art";
import { Hud, STAT_ICON } from "./Hud";
import { House } from "./House";
import { analyticsAvailable, getConsent, setConsent, track } from "../analytics";
import { audio } from "../audio";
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

/* ───────────── best score (The Morning After's rating) ───────────── */

const BEST_SCORE_KEY = "just-the-one.best-score";

function loadBestScore(): number {
  try {
    const v = Number(window.localStorage.getItem(BEST_SCORE_KEY));
    return Number.isFinite(v) && v > 0 ? Math.floor(v) : 0;
  } catch {
    return 0;
  }
}

function saveBestScore(pts: number) {
  try {
    window.localStorage.setItem(BEST_SCORE_KEY, String(pts));
  } catch {
    /* fine */
  }
}

const fmtPts = (n: number) => n.toLocaleString("en-GB");

/* ───────────── colour-coded card tags ───────────── */

const KIND: Record<Kind, { label: string; color: string }> = {
  host: { label: "Host", color: C.must },
  guest: { label: "Guest", color: C.sky },
  scene: { label: "Situation", color: C.sand },
  phone: { label: "Phone", color: "#AEB8FF" },
  brain: { label: "Inner voice", color: C.tang },
  oracle: { label: "A vision", color: "#FFD86B" },
  save: { label: "Second chance", color: "#FFD86B" },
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
      <p className="howto-head">Don’t go over the edge. Not for long.</p>
      <ul className="howto-list">
        {STATS.map((k) => (
          <li key={k}>
            <span className="howto-icon">{STAT_ICON[k]}</span>
            <span className="howto-name">{ENDS[k].label}</span>
            <span className="howto-ends">
              <span>{STATE_INFO[stateKey(k, "low")].name}</span>
              <i className="mini-track" aria-hidden="true" />
              <span>{STATE_INFO[stateKey(k, "high")].name}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="howto-foot">
        Push a meter to either end and you tip into a state. Pull it back within {STATE_LIMIT} cards, and never be in two
        at once, or your night is over.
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

/** Sound on/off, remembered between visits. */
function SoundToggle() {
  const [muted, setMuted] = useState(audio.muted);
  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={!muted}
      aria-label={muted ? "Turn sound on" : "Turn sound off"}
      onClick={() => {
        audio.unlock();
        audio.setMuted(!muted);
        setMuted(!muted);
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
        {muted ? (
          <path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}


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
  month: number;
  best: number;
  onStart: () => void;
  onBook: () => void;
  onPrivacy: () => void;
  onProfile: (p: Profile) => void;
  profile: Profile | null;
}

/* ───────────── who you are ───────────── */

const PROFILE_KEY = "just-the-one.profile";

function loadProfile(): Profile | null {
  try {
    const p = JSON.parse(window.localStorage.getItem(PROFILE_KEY) ?? "null") as Profile | null;
    return p && ["her", "him", "them"].includes(p.you) && ["men", "women", "anyone"].includes(p.into) ? p : null;
  } catch {
    return null;
  }
}

function saveProfile(p: Profile) {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
  } catch {
    /* fine: we'll just ask again next time */
  }
}

const YOU_LABEL: Record<Pronoun, string> = { her: "Her", him: "Him", them: "Them" };
const INTO_LABEL: Record<Into, string> = { men: "Men", women: "Women", anyone: "Anyone" };

/** Obituary text, rewritten for tonight's cast (names, the nickname). */
function castObit<T extends { headline: string; body: string; survivedBy: string; cause: string }>(o: T, cast: Cast): T {
  return { ...o, headline: castText(o.headline, cast), body: castText(o.body, cast), survivedBy: castText(o.survivedBy, cast), cause: castText(o.cause, cast) };
}

/** How long a phase banner stays up (matches its CSS animation). */
const BANNER_MS = 6600;

/** How long a picked answer shows its tick before moving on. */
const CONFIRM_MS = 650;

/** The two questions, one after the other, in a small sheet over the home screen. */
function AskSheet({ initial, onDone, onCancel }: { initial: Profile | null; onDone: (p: Profile) => void; onCancel: () => void }) {
  const [step, setStep] = useState<0 | 1>(0);
  const [you, setYou] = useState<Pronoun | null>(null);
  const [into, setInto] = useState<Into | null>(null);
  const [closing, setClosing] = useState(false);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);
  const busy = step === 0 ? you !== null : into !== null;

  const pickYou = (k: Pronoun) => {
    if (busy) return;
    setYou(k);
    audio.swipe();
    timers.current.push(window.setTimeout(() => setStep(1), CONFIRM_MS));
  };
  const pickInto = (k: Into) => {
    if (busy || !you) return;
    setInto(k);
    audio.swipe();
    timers.current.push(
      window.setTimeout(() => setClosing(true), CONFIRM_MS),
      window.setTimeout(() => onDone({ you, into: k }), CONFIRM_MS + 260),
    );
  };

  const q =
    step === 0
      ? { title: "Who’s going to Dana’s?", keys: ["her", "him", "them"] as const, labels: YOU_LABEL as Record<string, string>, picked: you, pick: pickYou as (k: string) => void, current: initial?.you }
      : { title: "And you’re into…", keys: ["men", "women", "anyone"] as const, labels: INTO_LABEL as Record<string, string>, picked: into, pick: pickInto as (k: string) => void, current: initial?.into };

  return (
    <div className="ask" data-closing={closing || undefined} onClick={(e) => e.target === e.currentTarget && !busy && onCancel()}>
      <div className="ask-sheet" role="dialog" aria-modal="true" aria-labelledby="ask-q">
        <button type="button" className="ask-x" onClick={onCancel} aria-label="Close">
          ×
        </button>
        <p className="ask-step">{step + 1} of 2</p>
        <div className="ask-body" key={step}>
          <h2 id="ask-q">{q.title}</h2>
          <div className="ask-opts" role="radiogroup" aria-labelledby="ask-q">
            {q.keys.map((k, i) => (
              <button
                key={k}
                type="button"
                role="radio"
                aria-checked={q.picked === k}
                data-on={q.picked === k || undefined}
                data-off={(q.picked !== null && q.picked !== k) || undefined}
                data-was={(q.picked === null && q.current === k) || undefined}
                style={{ animationDelay: `${i * 0.35}s` }}
                onClick={() => q.pick(k)}
              >
                {q.labels[k]}
                {q.picked === k && <span className="ask-tick" aria-hidden="true">✓</span>}
              </button>
            ))}
          </div>
          <p className="ask-note">{step === 0 ? "Your crowd at the party follows who you are." : "You can change these any time from the home screen."}</p>
        </div>
      </div>
    </div>
  );
}

/* ───────────── the scrapbook ───────────── */

function Scrapbook({ onClose }: { onClose: () => void }) {
  const book = loadBook();
  return (
    <div className="screen book">
      <header className="book-head">
        <button type="button" className="book-back" onClick={onClose} aria-label="Back">
          ←
        </button>
        <h2>Scrapbook</h2>
        <span className="book-count">
          {found(book)}/{total}
        </span>
      </header>
      <div className="book-pages">
        {SECTIONS.map((s) => {
          const got = s.items.filter((i) => book[s.key].includes(i.id)).length;
          return (
            <section key={s.key} className="book-section">
              <h3>
                {s.title} <span>{got}/{s.items.length}</span>
              </h3>
              <ul>
                {s.items.map((i) => {
                  const has = book[s.key].includes(i.id);
                  return (
                    <li key={i.id} data-found={has || undefined}>
                      {has ? i.name : "? ? ?"}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        <p className="book-foot">Stories finish when you see them through. Play it your way: some only open up if you say yes.</p>
      </div>
    </div>
  );
}

/** What players are told about their data. Keep it true: see "Play data" in the README. */
function Privacy({ onClose }: { onClose: () => void }) {
  return (
    <div className="screen book">
      <header className="book-head">
        <button type="button" className="book-back" onClick={onClose} aria-label="Back">
          ←
        </button>
        <h2>Privacy</h2>
      </header>
      <div className="book-pages" tabIndex={0} role="region" aria-label="Privacy notice">
        <section className="book-section">
          <p>David Roman makes this game. It only sends him play data if you say yes, and you can change your mind at any time.</p>
        </section>
        <section className="book-section">
          <h3>If you say yes</h3>
          <p>The game sends the choices you make on each card, how your nights go, your score and whether you tap Share.</p>
          <p>It sends who you’re playing as and who you’re into. That’s what you picked when you first played.</p>
          <p>
            It also sends your browser, type of phone or computer, screen size, time zone, how fast the page loads, which site you came from and
            your rough location, such as your town.
          </p>
          <p>A random ID links your visits. Your name, email and IP address aren’t stored, and your screen isn’t recorded.</p>
          <p>
            It’s for balancing the game. It’s never sold or used for ads. A company called PostHog stores it for David in Germany, for about a
            year.
          </p>
        </section>
        <section className="book-section">
          <h3>To stop it, see it or delete it</h3>
          <p>Tap “Play data: on” on the first screen to turn it off.</p>
          <p>
            To see or delete what’s been sent, email{" "}
            <a href="mailto:daviddmroman@gmail.com?subject=Just%20the%20One%20privacy">daviddmroman@gmail.com</a> and say when you played and on
            what, so he can find it.
          </p>
          <p>
            If you’re not happy with the answer, you can complain to the{" "}
            <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener">
              ICO
            </a>
            .
          </p>
        </section>
        <section className="book-section">
          <h3>Whatever you answer</h3>
          <p>Your best night, your scrapbook and who you play as are saved in your own browser. Clearing this site’s data deletes them.</p>
          <p>Vercel, an American company, hosts the game. It sees your IP address when the page loads, as any website’s host does.</p>
        </section>
        <p className="book-foot">Updated 30 December 2026</p>
      </div>
    </div>
  );
}

/** How long the door takes to swing open, then how long the screen takes to fade. */
const DOOR_MS = 750;
const FADE_MS = 900;

function Title({ month, best, onStart, onBook, onPrivacy, onProfile, profile }: TitleProps) {
  const [phase, setPhase] = useState<"idle" | "door" | "fade">("idle");
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const [asking, setAsking] = useState<null | "first" | "edit">(null);
  const [consent, setConsentState] = useState(getConsent);
  const answer = (c: "yes" | "no") => {
    setConsent(c);
    setConsentState(c);
  };

  const go = () => {
    if (phase !== "idle" || asking) return;
    audio.unlock();
    if (!profile) {
      setAsking("first");
      return;
    }
    openDoor();
  };

  const openDoor = () => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      onStart();
      return;
    }
    setPhase("door");
    timers.current.push(
      window.setTimeout(() => setPhase("fade"), DOOR_MS),
      window.setTimeout(() => onStart(), DOOR_MS + FADE_MS),
    );
  };

  return (
    <div className="screen title" data-leaving={phase === "fade" || undefined} data-asking={asking || undefined}>
      <SoundToggle />
      <p className="eyebrow">A house party survival game</p>
      <h1 className="logo">
        Just
        <br />
        <em>the</em> One
      </h1>
      <p className="lede">
        9 PM, Dana’s house party.
        <br />
        You said you’d be home by eleven.
      </p>

      <House month={month} open={phase !== "idle"} />

      <div className="title-foot">
        <p className="best-line">
          {loadBestScore() > 0 ? (
            <>
              Best night: <b>{fmtPts(loadBestScore())} pts</b> · stayed until <b>{fmtClock(best)}</b>
            </>
          ) : best > 0 ? (
            <>
              Personal best: stayed until <b>{fmtClock(best)}</b>
            </>
          ) : (
            "A new party every night."
          )}
        </p>
        <button type="button" className="cta cta-glow" onClick={go} disabled={phase !== "idle"}>
          Go on then!
        </button>
        {analyticsAvailable() && consent === null && (
          <p className="best-line" role="group" aria-label="Anonymous play data">
            Share anonymous play data to help balance the game?{" "}
            <button type="button" className="book-link" onClick={() => answer("yes")}>Sure</button>
            <button type="button" className="book-link" onClick={() => answer("no")}>No thanks</button>
          </p>
        )}
        <div className="home-links">
          <button type="button" className="book-link" onClick={onBook}>
            Scrapbook · {found(loadBook())}/{total}
          </button>
          {profile && (
            <button type="button" className="book-link" onClick={() => setAsking("edit")}>
              Playing as {YOU_LABEL[profile.you]}
            </button>
          )}
          {analyticsAvailable() && consent !== null && (
            <button type="button" className="book-link" aria-pressed={consent === "yes"} onClick={() => answer(consent === "yes" ? "no" : "yes")}>
              Play data: {consent === "yes" ? "on" : "off"}
            </button>
          )}
          <button type="button" className="book-link" onClick={onPrivacy}>
            Privacy
          </button>
        </div>
        <a className="credit" href="https://david-roman-portfolio.vercel.app" target="_blank" rel="noopener">
          A game by David Roman
        </a>
      </div>
      {asking && (
        <AskSheet
          initial={profile}
          onCancel={() => setAsking(null)}
          onDone={(p) => {
            const first = asking === "first";
            onProfile(p);
            setAsking(null);
            if (first) openDoor();
          }}
        />
      )}
    </div>
  );
}

interface OverProps {
  run: RunState;
  best: number;
  priorBest: number;
  priorScore: number;
  finds: string[];
  onAgain: () => void;
  onMenu: () => void;
}

function Over({ run, best, priorBest, priorScore, finds, onAgain, onMenu }: OverProps) {
  const end = run.over;
  if (!end) return null;
  const time = fmtClock(end.minutes);
  const obit = castObit(buildObit(end, time), run.cast);
  const score = scoreRun(run);
  const bestNight = score.total > priorScore && priorScore > 0;
  const latestYet = end.minutes > priorBest;
  // Labels that already quote someone ("“Heyyy… buddy.”") or contain a quote keep their own marks.
  const last = castText(end.lastChoice, run.cast);
  const decision = /[“"]/.test(last) ? last : `“${last}”`;
  return (
    <div className="over" role="dialog" aria-modal="true" aria-labelledby="obit-head">
      <article className="clip">
        <header className="masthead">
          <span>The Morning After</span>
          <span>Obituaries</span>
        </header>
        {bestNight && <div className="record-stamp">New best night</div>}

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

        <div className="rating" aria-label={`Rated ${score.stars} out of 5: ${score.review}, ${score.total} points`}>
          <span className="rating-stars" aria-hidden="true">
            {starString(score.stars)}
          </span>
          <span className="rating-review">“{score.review}”</span>
          <span className="rating-pts">{fmtPts(score.total)} pts</span>
          <span className="rating-parts">
            {score.parts.map((p) => `${p.label} ${fmtPts(p.pts)}`).join(" · ")}
          </span>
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
              <span>{latestYet ? "That was tonight" : `${fmtDuration(best)} at the party`}</span>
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
        {finds.length > 0 && (
          <p className="finds">
            <b>New in your scrapbook:</b> {finds.join(" · ")}
          </p>
        )}

        <div className="cta-row">
          <ShareButton
            where="obituary"
            className="cta cta-line"
            text={() =>
              shareText({ ending: end, stars: starString(score.stars), occasion: run.theme ? THEMES[run.theme].name : undefined, state: obit.state, headline: obit.headline, vision: visionLine(end.flags) })
            }
          />
          <button type="button" className="cta cta-ink" onClick={onAgain}>
            Play again
          </button>
        </div>
        <button type="button" className="menu-link" onClick={onMenu}>
          Back to menu
        </button>
      </article>
    </div>
  );
}

/* ───────────── the game ───────────── */

type Screen = "title" | "play" | "over" | "book" | "privacy";

export default function Game() {
  const [screen, setScreen] = useState<Screen>("title");
  const [finds, setFinds] = useState<string[]>([]);
  const [profile, setProfile] = useState<Profile | null>(loadProfile);
  const [run, setRun] = useState<RunState>(() => newRun());
  const [best, setBest] = useState<number>(loadBest);
  const [priorBest, setPriorBest] = useState(0);
  const [priorScore, setPriorScore] = useState(0);
  const [drag, setDrag] = useState<Side | null>(null);
  const [afterDirs, setAfterDirs] = useState<ReturnType<typeof directionOf> | null>(null);
  const afterTimer = useRef(0);
  const [hover, setHover] = useState<Side | null>(null);
  const [howto, setHowto] = useState(false);
  const [banner, setBanner] = useState<{ title: string; line: string; key: string } | null>(null);
  const openingBanner = useRef<{ title: string; line: string; key: string } | null>(null);
  // A banner plays once, then it's gone: it must never come back on a later turn.
  useEffect(() => {
    if (!banner) return;
    const t = window.setTimeout(() => setBanner((cur) => (cur?.key === banner.key ? null : cur)), BANNER_MS);
    return () => window.clearTimeout(t);
  }, [banner]);
  const runRef = useRef(run);
  const rngRef = useRef<() => number>(Math.random);

  const cardRef = useRef<SwipeHandle>(null);


  /** Every party is a fresh shuffle; only the date decides the theme. */
  const start = useCallback(() => {
    rngRef.current = Math.random;
    audio.unlock();
    audio.enterParty(0);
    const theme = pickTheme(new Date(), Math.random);
    const fresh = newRun(rngRef.current, theme, loadProfile() ?? undefined);
    runRef.current = fresh;
    setRun(fresh);
    setPriorBest(loadBest());
    setPriorScore(loadBestScore());
    setDrag(null);
    setHover(null);
    // announce the occasion: straight away, or once the how-to card is out of the way
    const opening = { title: `9 PM · ${THEMES[theme].name}`, line: THEMES[theme].line, key: `open-${Date.now()}` };
    openingBanner.current = seenHowto() ? null : opening;
    setBanner(seenHowto() ? opening : null);
    setHowto(!seenHowto());
    setScreen("play");
    track("run_started", { theme, first_time: !seenHowto() });
  }, []);

  const commit = useCallback((side: Side) => {
    const cur = runRef.current;
    if (cur.over) return;
    const next = choose(cur, side, rngRef.current);
    runRef.current = next;
    setRun(next);
    setDrag(null);
    audio.swipe();
    setAfterDirs(directionOf(cur, side));
    {
      // Every decision, keyed to the card as written (undoing the random left/right swap).
      const c = cur.card;
      const written: Side = c.mirrored ? (side === "left" ? "right" : "left") : side;
      track("card_choice", {
        card: c.id,
        kind: c.kind,
        pool: String(c.pool),
        choice: written,
        label: c[side].label,
        ended_run: Boolean(next.over),
        turn: cur.turn,
        minutes: cur.minutes,
        clock: fmtClock(cur.minutes),
        phase: PHASES[phaseAt(cur.minutes)].name,
        theme: cur.theme ?? "none",
        you: cur.cast.you,
        sobriety: cur.stats.sobriety,
        cool: cur.stats.cool,
        anxiety: cur.stats.anxiety,
        dignity: cur.stats.dignity,
      });
    }
    window.clearTimeout(afterTimer.current);
    afterTimer.current = window.setTimeout(() => setAfterDirs(null), 1400);
    for (const st of next.states) if (!cur.states.some((x) => x.key === st.key)) track("state_entered", { state: st.key, turn: next.turn });
    for (const st of cur.states) if (!next.states.some((x) => x.key === st.key) && !next.over) track("state_recovered", { state: st.key, turns: st.turns });
    if (next.card.kind === "oracle" && cur.card.kind !== "oracle") audio.vision();
    if (next.flags.includes("blessed") && !cur.flags.includes("blessed")) audio.blessed();
    if (next.over) audio.leave(Boolean(next.over.special));
    else if (phaseAt(next.minutes) !== phaseAt(cur.minutes)) audio.setPhase(phaseAt(next.minutes));
    if (next.card.kind === "oracle" && cur.card.kind !== "oracle") {
      track("oracle_seen", { animal: next.card.who, prophecy: next.pendingVision?.id ?? null, turn: next.turn });
    }
    for (const f of ["blessed", "defied"]) {
      if (next.flags.includes(f) && !cur.flags.includes(f)) track("prophecy_resolved", { kept: f === "blessed", card: cur.card.id });
    }
    if (next.over) {
      const o = next.over;
      setFinds(record(fromRun(next.used, next.flags, next.theme, o)));
      const ob = buildObit(o, fmtClock(o.minutes));
      track("run_ended", {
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
      const sc = scoreRun(next);
      if (sc.total > loadBestScore()) saveBestScore(sc.total);
      track("run_scored", { score: sc.total, stars: sc.stars, stories: sc.stories, escapes: sc.states, rare: sc.rare });
      setBest((b) => Math.max(b, next.over ? next.over.minutes : 0));
    } else if (phaseAt(next.minutes) !== phaseAt(cur.minutes)) {
      const ph = PHASES[phaseAt(next.minutes)];
      setBanner({ title: `${ph.hour} · ${ph.name}`, line: ph.line, key: `phase-${next.turn}` });
      track("phase_reached", { phase: PHASES[phaseAt(next.minutes)].name, turn: next.turn });
    }
  }, []);

  const pick = useCallback((side: Side) => cardRef.current?.fling(side), []);

  const finishHowto = useCallback(() => {
    track("howto_dismissed");
    audio.swipe();
    if (openingBanner.current) setBanner(openingBanner.current);
    openingBanner.current = null;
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
      } else if (
        (screen === "title" || screen === "over") &&
        (e.key === "Enter" || e.key === " ") &&
        !(e.target instanceof HTMLButtonElement || e.target instanceof HTMLAnchorElement)
      ) {
        e.preventDefault();
        start();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [screen, start]);

  const phase = phaseAt(run.minutes);
  const card = howto ? HOWTO_CARD : castCard(run.card, run.cast);
  const kind = KIND[card.kind];
  const foretold = !howto && !ended && run.prophecy?.id === card.id;
  const active: Side | null = ended || howto ? null : (drag ?? hover);
  const dots = active ? previewOf(run, active) : null;
  // Which way each meter went is only revealed once the choice is made.
  const dirs = active ? null : afterDirs;
  const clock = clockParts(useTween(run.minutes));
  const fail = run.over ? castObit(buildObit(run.over, fmtClock(run.over.minutes)), run.cast) : null;

  return (
    <main className="stage">
      <div
        className="phone"
        data-phase={screen === "play" || screen === "over" ? phase : 0}
        data-states={screen !== "play" ? undefined : run.states.map((s) => s.key).join(" ") || undefined}
      >
        <div className="glow" aria-hidden="true" />

        {screen === "title" && (
          <Title
            month={new Date().getMonth()}
            best={best}
            profile={profile}
            onStart={start}
            onBook={() => setScreen("book")}
            onPrivacy={() => setScreen("privacy")}
            onProfile={(p) => {
              saveProfile(p);
              setProfile(p);
              track("profile_set", { you: p.you, into: p.into });
            }}
          />
        )}
        {screen === "book" && <Scrapbook onClose={() => setScreen("title")} />}
        {screen === "privacy" && <Privacy onClose={() => setScreen("title")} />}

        {(screen === "play" || screen === "over") && (
          <div className="screen play" aria-hidden={screen === "over" || undefined}>
            <Hud stats={run.stats} dots={dots} dirs={dirs} states={run.states} />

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
                <div className="phase-name">
                  {PHASES[phase].name}
                  <SoundToggle />
                </div>
                {best > 0 && <div className="phase-best">Best {fmtClock(best)}</div>}
              </div>
            </div>

            <div className="prompt" aria-live="polite" data-vision={card.kind === "oracle" || card.kind === "save" || foretold || undefined}>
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
                  <b>{banner.title}</b>
                  <span>{banner.line}</span>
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

        {screen === "over" && <Over run={run} best={best} priorBest={priorBest} priorScore={priorScore} finds={finds} onAgain={start} onMenu={() => setScreen("title")} />}
      </div>
      <p className="desk-hint">Drag the card, or use the left and right arrow keys.</p>
    </main>
  );
}
