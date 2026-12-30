/**
 * PostHog analytics, shared EU project across David's games. Every event carries
 * `game: "just-the-one"` so it can be told apart from Old Maw and the rest.
 *
 * Only runs on the live site and only after the player says yes, so local dev and previews don't pollute the data.
 * Loaded with PostHog's standard snippet (no npm dependency).
 */

const KEY = "phc_uS5Ckmetmxs7Qu5WBDnjzFHKXLDWQiCPeJ6wrWDKNBF4";
/** Sent through our own domain (see vercel.json) so ad blockers and Safari tracking protection don't drop it. */
const HOST = "/ingest";
const UI_HOST = "https://eu.posthog.com";
const LIVE_HOSTS = ["just-the-one.vercel.app"];
export const GAME_VERSION = "1.1.0";

type Props = Record<string, string | number | boolean | null | undefined>;
interface PostHog {
  init: (key: string, opts: Record<string, unknown>) => void;
  capture: (event: string, props?: Props) => void;
  register: (props: Props) => void;
  opt_out_capturing: () => void;
  opt_in_capturing: () => void;
}

declare global {
  interface Window {
    posthog?: PostHog & unknown[];
  }
}

let ready = false;
let loaded = false;

const CONSENT_KEY = "jto.analytics.consent.v1"; // "yes" | "no"
export type Consent = "yes" | "no" | null;

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "yes" || v === "no" ? v : null;
  } catch {
    return "no";
  }
}

/** True where analytics can run at all (the live site), so the consent question only shows there. */
export const analyticsAvailable = () => LIVE_HOSTS.includes(location.hostname);

export function setConsent(c: "yes" | "no") {
  try {
    localStorage.setItem(CONSENT_KEY, c);
  } catch {
    /* storage blocked: we just ask again next visit */
  }
  if (c === "yes") {
    initAnalytics();
    track("analytics_opt_in");
  } else if (ready) {
    window.posthog?.opt_out_capturing();
    ready = false;
  }
}

/** PostHog's standard loader: queues calls until the real library arrives. */
function loadSnippet() {
  /* eslint-disable */
  // prettier-ignore
  (function(t: Document, e: any) { var o: any, n: any, p: any, r: any; e.__SV || ((window as any).posthog = e, e._i = [], e.init = function(i: any, s: any, a: any) { function g(t: any, e: any) { var o = e.split("."); 2 == o.length && (t = t[o[0]], e = o[1]), t[e] = function() { t.push([e].concat(Array.prototype.slice.call(arguments, 0))) } } (p = t.createElement("script")).type = "text/javascript", p.crossOrigin = "anonymous", p.async = !0, p.src = s.api_host + "/static/array.js", (r = t.getElementsByTagName("script")[0]).parentNode.insertBefore(p, r); var u = e; for (void 0 !== a ? u = e[a] = [] : a = "posthog", u.people = u.people || [], u.toString = function(t: any) { var e = "posthog"; return "posthog" !== a && (e += "." + a), t || (e += " (stub)"), e }, u.people.toString = function() { return u.toString(1) + ".people (stub)" }, o = "init capture register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset isFeatureEnabled getFeatureFlag identify".split(" "), n = 0; n < o.length; n++) g(u, o[n]); e._i.push([i, s, a]) }, e.__SV = 1) })(document, (window as any).posthog || []);
  /* eslint-enable */
}

export function initAnalytics() {
  try {
    if (ready || !analyticsAvailable() || getConsent() !== "yes") return;
    if (loaded) {
      window.posthog?.opt_in_capturing(); // turned back on after an opt-out this visit
      ready = true;
      return;
    }
    loadSnippet();
    window.posthog?.init(KEY, {
      api_host: HOST,
      ui_host: UI_HOST,
      person_profiles: "identified_only",
      capture_pageview: true,
      autocapture: false,
      persistence: "localStorage", // no cookies
      disable_session_recording: true, // on for the whole PostHog project, but players here only agree to play data
    });
    window.posthog?.register({ game: "just-the-one", game_version: GAME_VERSION, mobile: matchMedia("(pointer: coarse)").matches });
    ready = loaded = true;
  } catch {
    /* analytics must never break the game */
  }
}

export function track(event: string, props?: Props) {
  if (!ready) return;
  try {
    window.posthog?.capture(event, props);
  } catch {
    /* ignore */
  }
}
