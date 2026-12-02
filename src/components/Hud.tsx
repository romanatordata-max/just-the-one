import type { ReactNode } from "react";
import type { Dir, Dot } from "../game/engine";
import { ENDS } from "../game/obits";
import { STATS } from "../game/types";
import type { StatKey } from "../game/types";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export const STAT_ICON: Record<StatKey, ReactNode> = {
  // a coupe glass
  sobriety: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 4.5h16l-8 9z" fill="currentColor" />
      <path d="M12 13v6.5M7.5 20h9" {...stroke} />
    </svg>
  ),
  // sunglasses
  cool: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 9.5h19" {...stroke} />
      <path d="M3.5 9.5h7v2.2a3.5 3.5 0 0 1-7 0zM13.5 9.5h7v2.2a3.5 3.5 0 0 1-7 0z" fill="currentColor" />
    </svg>
  ),
  // a spiral
  anxiety: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10.5 12.5a1.5 1.5 0 0 1 3 0a3 3 0 0 1-6 0a4.5 4.5 0 0 1 9 0a6 6 0 0 1-12 0a7.5 7.5 0 0 1 15 0" {...stroke} />
    </svg>
  ),
  // a bow tie
  dignity: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6.5l7 4v3l-7 4zM21 6.5l-7 4v3l7 4z" fill="currentColor" />
      <rect x="9.6" y="9.6" width="4.8" height="4.8" rx="1.2" fill="currentColor" />
    </svg>
  ),
};

interface MeterProps {
  stat: StatKey;
  value: number;
  dot: Dot;
  dir: Dir;
  drift: 1 | -1;
}

function Meter({ stat, value, dot, dir, drift }: MeterProps) {
  const meta = ENDS[stat];
  const v = Math.max(0, Math.min(100, Math.round(value)));
  const danger = v <= 15 ? "low" : v >= 85 ? "high" : "";
  const warn = danger === "low" ? `, close to ${meta.low}` : danger === "high" ? `, close to ${meta.high}` : "";
  return (
    <div
      className="meter"
      data-danger={danger || undefined}
      data-dir={dir > 0 ? "up" : dir < 0 ? "down" : undefined}
      role="meter"
      aria-label={meta.label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={v}
      aria-valuetext={`${v}%${warn}`}
      title={`${meta.label}: ${meta.low} at 0%, ${meta.high} at 100%`}
    >
      <span className="dot-slot" aria-hidden="true">
        <span className="dot" data-size={dot ?? "none"} />
      </span>
      <span className="meter-icon" key={v}>
        {STAT_ICON[stat]}
      </span>
      <span className="meter-label">{meta.label}</span>
      <span className="track" aria-hidden="true">
        <span className="knob" data-drift={drift > 0 ? "up" : "down"} style={{ left: `${v}%` }} />
      </span>
    </div>
  );
}

interface HudProps {
  stats: Record<StatKey, number>;
  dots: Record<StatKey, Dot> | null;
  dirs: Record<StatKey, Dir> | null;
  drift: Record<StatKey, 1 | -1>;
}

export function Hud({ stats, dots, dirs, drift }: HudProps) {
  return (
    <div className="hud" role="group" aria-label="Status meters. Either end of any meter ends the night.">
      {STATS.map((k) => (
        <Meter key={k} stat={k} value={stats[k]} dot={dots ? dots[k] : null} dir={dirs ? dirs[k] : 0} drift={drift[k]} />
      ))}
    </div>
  );
}
