import { fmtClock } from "./engine";
import type { ThemeKey } from "./types";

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

/** The emoji beside the ending: a skull for falling, something kinder for leaving on your own terms. */
const ENDING_MARK: Record<string, string> = {
  "Last One Standing": "🌅",
  "A Person of Your Word": "🏠",
};

/**
 * The share text, written like the obituary it comes from:
 *
 *   🗞️ Just the One
 *   “Fled the premises and can never go back”
 *   💀 Total Shame · left at 4:20 AM
 */
export function shareText(opts: {
  ending: { minutes: number };
  state: string;
  headline: string;
  vision?: string;
}): string {
  const { ending, state, headline, vision } = opts;
  const lines = [
    "🗞️ Just the One",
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
