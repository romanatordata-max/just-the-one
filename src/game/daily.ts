import { fmtClock } from "./engine";
import type { ThemeKey } from "./types";

/** Day one of the daily party. Party #1 is this date. */
const LAUNCH = Date.UTC(2026, 11, 2);
const DAILY_KEY = "staying-for-one.daily";

/** Today's date in the player's own time zone, as YYYY-MM-DD. */
export function todayKey(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Which party it is tonight. December is the Christmas party. */
export function themeFor(key: string): ThemeKey | null {
  return key.slice(5, 7) === "12" ? "xmas" : null;
}

/** A line for the share text if an animal spoke to you tonight. */
export function visionLine(flags: string[]): string | undefined {
  if (flags.includes("oracle_cat")) return flags.includes("blessed") ? "🐈✨ Kevin spoke to me. I listened." : "🐈✨ Kevin spoke to me.";
  if (flags.includes("oracle_dog")) return flags.includes("blessed") ? "🐕✨ Biscuit spoke to me. I listened." : "🐕✨ Biscuit spoke to me.";
  return undefined;
}

export function partyNumber(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Math.floor((Date.UTC(y, m - 1, d) - LAUNCH) / 86_400_000) + 1;
}

/** Small, fast, seedable RNG. Same seed, same choices: same party for everyone. */
export function seededRng(key: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) h = Math.imul(h ^ key.charCodeAt(i), 16777619);
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface DailyResult {
  key: string;
  minutes: number;
  turns: number;
  state: string;
  headline: string;
  vision?: string;
}

export function loadDaily(key: string): DailyResult | null {
  try {
    const v = JSON.parse(window.localStorage.getItem(DAILY_KEY) ?? "null") as DailyResult | null;
    return v && v.key === key ? v : null;
  } catch {
    return null;
  }
}

export function saveDaily(r: DailyResult) {
  try {
    window.localStorage.setItem(DAILY_KEY, JSON.stringify(r));
  } catch {
    /* storage unavailable: the result still shows for this session */
  }
}

/** The emoji beside the ending: a skull for falling, something kinder for leaving on your own terms. */
const ENDING_MARK: Record<string, string> = {
  "Last One Standing": "🌅",
  "A Person of Your Word": "🏠",
};

/**
 * The share text, written like the obituary it comes from:
 *
 *   🗞️ Just the One #1
 *   “Fled the premises and can never go back”
 *   💀 Total Shame · left at 4:20 AM
 */
export function shareText(opts: {
  daily: number | null;
  ending: { minutes: number };
  state: string;
  headline: string;
  vision?: string;
}): string {
  const { daily, ending, state, headline, vision } = opts;
  const lines = [
    daily ? `🗞️ Just the One #${daily}` : "🗞️ Just the One (free play)",
    `“${headline}”`,
    `${ENDING_MARK[state] ?? "💀"} ${state} · left at ${fmtClock(ending.minutes)}`,
  ];
  if (vision) lines.push(vision);
  let url = "";
  try {
    if (window.top === window && /^https?:$/.test(location.protocol)) url = location.origin + location.pathname;
  } catch {
    /* embedded somewhere we can't inspect: leave the link off */
  }
  if (url) lines.push(url);
  return lines.join("\n");
}

/** Native share sheet on phones, clipboard elsewhere. Resolves to what happened. */
export async function shareOut(text: string): Promise<"shared" | "copied" | "failed"> {
  const coarse = window.matchMedia?.("(pointer: coarse)").matches;
  if (coarse && navigator.share) {
    try {
      await navigator.share({ text });
      return "shared";
    } catch (e) {
      if ((e as Error)?.name === "AbortError") return "failed";
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    return "copied";
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok ? "copied" : "failed";
  }
}
