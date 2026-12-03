/**
 * The party, heard from the hallway. Everything is synthesised live with the Web Audio API:
 * no audio files to load.
 *
 *  - a soft jazz-house loop that changes with each stage of the night, low-passed as if
 *    through a wall, opening up when the front door does
 *  - a crowd murmur bed, the odd glass clink, birds at dawn
 *  - small effects: swipe, new-phase chime, the vision's shimmer, a record stop when you leave
 *
 * Audio can only start from a tap, so `unlock()` is called from the start button's click.
 */
import type { Phase } from "./game/types";

const MUTE_KEY = "just-the-one.muted";
const MASTER = 0.6;

/** Per stage of the night: tempo, how muffled, how busy. Steps are 16ths in a bar. */
interface Groove {
  bpm: number;
  cutoff: number;
  crowd: number;
  kick: number[];
  kickGain: number;
  hat: number[];
  hatGain: number;
  clap: number[];
  bass: number[];
  chords: number[];
  chordLen: number;
  birds?: boolean;
}

const GROOVES: Record<Phase, Groove> = {
  0: { bpm: 92, cutoff: 1100, crowd: 0.05, kick: [0, 8], kickGain: 0.45, hat: [], hatGain: 0, clap: [], bass: [0, 6, 10], chords: [0], chordLen: 3.2 },
  1: { bpm: 108, cutoff: 1500, crowd: 0.1, kick: [0, 4, 8, 12], kickGain: 0.55, hat: [2, 6, 10, 14], hatGain: 0.22, clap: [], bass: [0, 3, 6, 10, 14], chords: [0, 6, 12], chordLen: 0.5 },
  2: { bpm: 122, cutoff: 2300, crowd: 0.08, kick: [0, 4, 8, 12], kickGain: 0.85, hat: [2, 6, 10, 14], hatGain: 0.32, clap: [4, 12], bass: [0, 2, 6, 8, 10, 14], chords: [2, 6, 10, 14], chordLen: 0.22 },
  3: { bpm: 100, cutoff: 1250, crowd: 0.035, kick: [0, 10], kickGain: 0.5, hat: [6, 14], hatGain: 0.14, clap: [], bass: [0, 8], chords: [0], chordLen: 3.4 },
  4: { bpm: 76, cutoff: 800, crowd: 0.012, kick: [], kickGain: 0, hat: [], hatGain: 0, clap: [], bass: [0], chords: [0], chordLen: 4.5, birds: true },
  5: { bpm: 84, cutoff: 1000, crowd: 0.03, kick: [0, 8], kickGain: 0.3, hat: [4, 12], hatGain: 0.1, clap: [], bass: [0, 8], chords: [0, 8], chordLen: 2.6, birds: true },
  6: { bpm: 80, cutoff: 900, crowd: 0.02, kick: [0], kickGain: 0.25, hat: [8], hatGain: 0.08, clap: [], bass: [0, 10], chords: [0], chordLen: 3.8, birds: true },
};

/** Dm9 · G13 · Cmaj9 · Am9: warm, unhurried, a bit late-night. MIDI note numbers. */
const CHORDS = [
  [62, 65, 69, 72, 76],
  [59, 64, 65, 69],
  [60, 64, 67, 71, 74],
  [57, 60, 64, 67, 71],
];
const ROOTS = [38, 31, 36, 33];

const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

class PartyAudio {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private wall!: BiquadFilterNode;
  private music!: GainNode;
  private crowd!: GainNode;
  private fx!: GainNode;
  private noise!: AudioBuffer;
  private groove: Groove = GROOVES[0];
  private step = 0;
  private bar = 0;
  private next = 0;
  private timer = 0;
  private ambient = 0;
  private playing = false;
  private silent: HTMLAudioElement | null = null;
  muted = false;

  constructor() {
    try {
      this.muted = window.localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      /* default to sound on */
    }
  }

  /**
   * iPhones treat Web Audio as "ambient" sound, which the ring/silent switch mutes. Asking for
   * the playback session (Safari 16.4+), and on older versions playing a silent media element
   * from a tap, moves us to the media channel so the game is heard like any video would be.
   */
  private claimMediaSession() {
    try {
      const nav = navigator as unknown as { audioSession?: { type: string } };
      if (nav.audioSession) nav.audioSession.type = "playback";
    } catch {
      /* not supported */
    }
    if (this.silent) return;
    try {
      const rate = 8000;
      const n = rate / 2;
      const buf = new ArrayBuffer(44 + n * 2);
      const v = new DataView(buf);
      const str = (o: number, t: string) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
      str(0, "RIFF");
      v.setUint32(4, 36 + n * 2, true);
      str(8, "WAVEfmt ");
      v.setUint32(16, 16, true);
      v.setUint16(20, 1, true);
      v.setUint16(22, 1, true);
      v.setUint32(24, rate, true);
      v.setUint32(28, rate * 2, true);
      v.setUint16(32, 2, true);
      v.setUint16(34, 16, true);
      str(36, "data");
      v.setUint32(40, n * 2, true);
      const el = new Audio(URL.createObjectURL(new Blob([buf], { type: "audio/wav" })));
      el.loop = true;
      el.setAttribute("playsinline", "");
      el.volume = 0.01;
      void el.play().catch(() => {});
      this.silent = el;
    } catch {
      /* fine: desktop browsers don't need this */
    }
  }

  /** Call from a tap. Creates the audio graph the first time. */
  unlock() {
    this.claimMediaSession();
    if (!this.ctx) {
      const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      this.ctx = ctx;
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : MASTER;
      this.master.connect(ctx.destination);

      this.wall = ctx.createBiquadFilter();
      this.wall.type = "lowpass";
      this.wall.frequency.value = 350;
      this.wall.Q.value = 0.7;
      this.wall.connect(this.master);

      this.music = ctx.createGain();
      this.music.gain.value = 0.9;
      this.music.connect(this.wall);

      this.fx = ctx.createGain();
      this.fx.gain.value = 0.8;
      this.fx.connect(this.master);

      // a few seconds of soft pink-ish noise, reused for the crowd, hats, claps and swishes
      const len = ctx.sampleRate * 4;
      this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = this.noise.getChannelData(0);
      let b = 0;
      for (let i = 0; i < len; i++) {
        b = 0.97 * b + 0.03 * (Math.random() * 2 - 1);
        d[i] = b * 3 + (Math.random() * 2 - 1) * 0.15;
      }

      this.crowd = ctx.createGain();
      this.crowd.gain.value = 0;
      this.buildCrowd();

      // iOS can drop the context to "suspended" or "interrupted" (a call, the lock screen);
      // any later tap brings it back
      const wake = () => {
        if (this.ctx && this.ctx.state !== "running" && !document.hidden) void this.ctx.resume();
        if (this.silent && this.silent.paused && this.playing) void this.silent.play().catch(() => {});
      };
      window.addEventListener("pointerdown", wake, { passive: true });
      window.addEventListener("touchend", wake, { passive: true });
      window.addEventListener("keydown", wake);

      document.addEventListener("visibilitychange", () => {
        if (!this.ctx) return;
        if (document.hidden) void this.ctx.suspend();
        else if (this.playing) void this.ctx.resume();
      });
    }
    // a one-sample silent blip inside the tap: older iOS only unlocks audio this way
    try {
      const blip = this.ctx.createBufferSource();
      blip.buffer = this.ctx.createBuffer(1, 1, 22050);
      blip.connect(this.ctx.destination);
      blip.start(0);
    } catch {
      /* fine */
    }
    void this.ctx.resume();
  }

  setMuted(m: boolean) {
    this.muted = m;
    try {
      window.localStorage.setItem(MUTE_KEY, m ? "1" : "0");
    } catch {
      /* fine */
    }
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : MASTER, this.ctx.currentTime, 0.08);
  }

  /** The door opens: start the loop muffled, then let the room in. */
  enterParty(phase: Phase) {
    const ctx = this.ctx;
    if (!ctx) return;
    this.groove = GROOVES[phase];
    const t = ctx.currentTime;
    this.wall.frequency.cancelScheduledValues(t);
    this.wall.frequency.setValueAtTime(320, t);
    this.wall.frequency.exponentialRampToValueAtTime(this.groove.cutoff, t + 1.6);
    this.music.gain.cancelScheduledValues(t);
    this.music.gain.setTargetAtTime(0.9, t, 0.2);
    this.crowd.gain.setTargetAtTime(this.groove.crowd, t, 0.8);
    this.whoosh(0.45, 300, 1800, 0.18);
    if (!this.playing) {
      this.playing = true;
      this.step = 0;
      this.bar = 0;
      this.next = t + 0.08;
      this.timer = window.setInterval(() => this.tick(), 25);
      this.ambient = window.setInterval(() => this.ambience(), 1000);
    }
  }

  /** A new stage of the night: change the groove from the next bar. */
  setPhase(phase: Phase) {
    const ctx = this.ctx;
    if (!ctx) return;
    this.groove = GROOVES[phase];
    const t = ctx.currentTime;
    this.wall.frequency.setTargetAtTime(this.groove.cutoff, t, 1.2);
    this.crowd.gain.setTargetAtTime(this.groove.crowd, t, 1.5);
    this.chime();
  }

  /** The night ends: the record winds down and the room goes quiet. */
  leave(win: boolean) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime;
    if (win) {
      this.arp([72, 76, 79, 84], 0.12, 0.18);
    } else {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(180, t);
      o.frequency.exponentialRampToValueAtTime(28, t + 0.7);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.75);
      const lp = ctx.createBiquadFilter();
      lp.frequency.value = 900;
      o.connect(lp).connect(g).connect(this.fx);
      o.start(t);
      o.stop(t + 0.8);
    }
    this.wall.frequency.setTargetAtTime(260, t, 0.35);
    this.music.gain.setTargetAtTime(0.35, t, 0.5);
    this.crowd.gain.setTargetAtTime(0.01, t, 0.6);
  }

  swipe() {
    this.whoosh(0.2, 2400, 600, 0.06);
  }

  vision() {
    this.arp([79, 83, 86, 91, 95], 0.09, 0.09);
  }

  blessed() {
    this.arp([72, 79, 84, 88, 91], 0.1, 0.12);
  }

  private chime() {
    this.arp([76, 83], 0.16, 0.1);
  }

  /* ───────────── scheduling ───────────── */

  private tick() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== "running") return;
    if (this.next < ctx.currentTime - 0.2) this.next = ctx.currentTime + 0.05;
    while (this.next < ctx.currentTime + 0.12) {
      this.play(this.step, this.next);
      const sixteenth = 60 / this.groove.bpm / 4;
      this.next += sixteenth;
      this.step = (this.step + 1) % 16;
      if (this.step === 0) this.bar++;
    }
  }

  private play(step: number, t: number) {
    const g = this.groove;
    const chord = this.bar % 4;
    if (g.kick.includes(step)) this.kick(t, g.kickGain);
    if (g.hat.includes(step)) this.hat(t, g.hatGain);
    if (g.clap.includes(step)) this.clap(t);
    if (g.bass.includes(step)) this.bass(ROOTS[chord] + (step === 6 || step === 14 ? 12 : 0), t, step === 0 ? 0.5 : 0.22);
    if (g.chords.includes(step)) this.keys(CHORDS[chord], t, g.chordLen);
  }

  private ambience() {
    const ctx = this.ctx;
    if (!ctx || !this.playing || ctx.state !== "running") return;
    if (this.groove.birds) {
      if (Math.random() < 0.35) this.bird();
    } else if (Math.random() < 0.09) {
      this.clink();
    }
  }

  /* ───────────── instruments ───────────── */

  private kick(t: number, gain: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.setValueAtTime(110, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    o.connect(g).connect(this.music);
    o.start(t);
    o.stop(t + 0.35);
  }

  private noiseHit(t: number, dur: number, gain: number, type: BiquadFilterType, freq: number, dest: AudioNode, q = 0.8) {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = freq;
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f).connect(g).connect(dest);
    s.start(t, Math.random() * 3);
    s.stop(t + dur + 0.02);
  }

  private hat(t: number, gain: number) {
    this.noiseHit(t, 0.05, gain, "highpass", 7000, this.music);
  }

  private clap(t: number) {
    for (const d of [0, 0.012, 0.026]) this.noiseHit(t + d, 0.11, 0.3, "bandpass", 1500, this.music, 1.2);
  }

  private bass(note: number, t: number, len: number) {
    const ctx = this.ctx!;
    const o = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = hz(note);
    f.type = "lowpass";
    f.frequency.value = 420;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.32, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(f).connect(g).connect(this.music);
    o.start(t);
    o.stop(t + len + 0.05);
  }

  /** A soft electric-piano voice. */
  private keys(notes: number[], t: number, len: number) {
    const ctx = this.ctx!;
    for (const n of notes) {
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.045, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.018, t + Math.min(0.35, len * 0.5));
      g.gain.exponentialRampToValueAtTime(0.0008, t + len);
      g.connect(this.music);
      for (const [type, mult, amt, det] of [
        ["sine", 1, 1, -4],
        ["sine", 1, 1, 5],
        ["triangle", 2, 0.18, 0],
      ] as const) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = hz(n) * mult;
        o.detune.value = det;
        const a = ctx.createGain();
        a.gain.value = amt;
        o.connect(a).connect(g);
        o.start(t);
        o.stop(t + len + 0.05);
      }
    }
  }

  /** The crowd next door: noise shaped into vowel-ish bands, swelling and falling. */
  private buildCrowd() {
    const ctx = this.ctx!;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    s.loop = true;
    const swell = ctx.createGain();
    swell.gain.value = 0.7;
    for (const [freq, rate] of [
      [520, 0.23],
      [1150, 0.37],
      [2300, 0.51],
    ] as const) {
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.value = freq;
      f.Q.value = 1.4;
      const g = ctx.createGain();
      g.gain.value = 0.5;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = rate;
      const depth = ctx.createGain();
      depth.gain.value = 0.35;
      lfo.connect(depth).connect(g.gain);
      lfo.start();
      s.connect(f).connect(g).connect(swell);
    }
    swell.connect(this.crowd).connect(this.master);
    s.start();
  }

  private clink() {
    const ctx = this.ctx!;
    const t = ctx.currentTime + 0.05;
    const base = 2600 + Math.random() * 1400;
    for (const [d, m] of [
      [0, 1],
      [0.07 + Math.random() * 0.05, 1.07],
    ] as const) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = base * m;
      g.gain.setValueAtTime(0.025, t + d);
      g.gain.exponentialRampToValueAtTime(0.0005, t + d + 0.5);
      o.connect(g).connect(this.fx);
      o.start(t + d);
      o.stop(t + d + 0.55);
    }
  }

  private bird() {
    const ctx = this.ctx!;
    let t = ctx.currentTime + 0.05;
    const n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const f0 = 2600 + Math.random() * 1200;
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f0 * 1.45, t + 0.07);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 0.1);
      o.connect(g).connect(this.fx);
      o.start(t);
      o.stop(t + 0.12);
      t += 0.13 + Math.random() * 0.08;
    }
  }

  private whoosh(dur: number, from: number, to: number, gain: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t = ctx.currentTime;
    const s = ctx.createBufferSource();
    s.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = "bandpass";
    f.Q.value = 1.1;
    f.frequency.setValueAtTime(from, t);
    f.frequency.exponentialRampToValueAtTime(to, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.3);
    g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    s.connect(f).connect(g).connect(this.fx);
    s.start(t, Math.random() * 3);
    s.stop(t + dur + 0.02);
  }

  private arp(notes: number[], gap: number, gain: number) {
    const ctx = this.ctx;
    if (!ctx) return;
    const t0 = ctx.currentTime + 0.02;
    notes.forEach((n, i) => {
      const t = t0 + i * gap;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = hz(n);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain * 0.35, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 0.9);
      o.connect(g).connect(this.fx);
      o.start(t);
      o.stop(t + 0.95);
    });
  }
}

export const audio = new PartyAudio();
