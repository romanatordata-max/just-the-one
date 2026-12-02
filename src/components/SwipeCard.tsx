import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import type { CSSProperties, PointerEvent as ReactPointerEvent, ReactNode } from "react";
import type { Card, Side } from "../game/types";
import { Art, C, toneOf } from "./Art";

export interface SwipeHandle {
  /** Throw the card off to one side and commit that choice (used by buttons and arrow keys). */
  fling: (side: Side) => void;
}

interface Props {
  card: Card;
  /** a choice button is being hovered or focused: lean the card that way */
  hover: Side | null;
  onLean: (side: Side | null) => void;
  onCommit: (side: Side) => void;
  /** custom face instead of the card's art (the how-to card) */
  children?: ReactNode;
  className?: string;
}

const prefersReducedMotion = () =>
  typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export const SwipeCard = forwardRef<SwipeHandle, Props>(function SwipeCard({ card, hover, onLean, onCommit, children, className }, ref) {
  const el = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const hoverRef = useRef(hover);
  hoverRef.current = hover;
  const drag = useRef({
    on: false,
    id: -1,
    x0: 0,
    y0: 0,
    dx: 0,
    dy: 0,
    px: 0,
    pt: 0,
    vx: 0,
    side: null as Side | null,
    done: false,
  });

  const width = () => el.current?.offsetWidth || 280;

  /** Position the card; stamp opacity follows how far it has travelled. */
  const place = (dx: number, dy: number, animate: boolean) => {
    const node = el.current;
    if (!node) return;
    const w = width();
    const rot = clamp((dx / w) * 20, -24, 24);
    const p = clamp((Math.abs(dx) - 8) / (w * 0.2), 0, 1);
    node.style.transition = animate ? "" : "none";
    node.style.transform = `translate3d(${dx}px, ${dy}px, 0) rotate(${rot}deg)`;
    node.style.setProperty("--pl", dx < 0 ? String(p) : "0");
    node.style.setProperty("--pr", dx > 0 ? String(p) : "0");
  };

  const restX = () => (hoverRef.current === "left" ? -1 : hoverRef.current === "right" ? 1 : 0) * width() * 0.17;

  const fling = (side: Side) => {
    const s = drag.current;
    const node = el.current;
    if (s.done || !node) return;
    s.done = true;
    s.on = false;
    const dir = side === "left" ? -1 : 1;
    node.style.transition = "transform .3s cubic-bezier(.45,0,.8,.5), opacity .3s ease-in";
    node.style.transform = `translate3d(${dir * width() * 1.4}px, ${s.dy + 28}px, 0) rotate(${dir * 26}deg)`;
    node.style.opacity = "0";
    node.style.setProperty("--pl", dir < 0 ? "1" : "0");
    node.style.setProperty("--pr", dir > 0 ? "1" : "0");
    onLean(side);
    timer.current = window.setTimeout(() => onCommit(side), prefersReducedMotion() ? 0 : 220);
  };

  useImperativeHandle(ref, () => ({ fling }));
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Lean toward a hovered / focused choice button.
  useEffect(() => {
    const s = drag.current;
    if (s.on || s.done) return;
    place(restX(), 0, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hover]);

  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = drag.current;
    if (s.done || s.on || (e.pointerType === "mouse" && e.button !== 0)) return;
    s.on = true;
    s.id = e.pointerId;
    s.x0 = e.clientX;
    s.y0 = e.clientY;
    s.dx = 0;
    s.dy = 0;
    s.px = e.clientX;
    s.pt = e.timeStamp;
    s.vx = 0;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      /* capture is a nicety, not a requirement */
    }
  };

  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = drag.current;
    if (!s.on || e.pointerId !== s.id) return;
    s.dx = e.clientX - s.x0;
    s.dy = (e.clientY - s.y0) * 0.3;
    const dt = e.timeStamp - s.pt;
    if (dt > 0) {
      s.vx = 0.7 * ((e.clientX - s.px) / dt) + 0.3 * s.vx;
      s.px = e.clientX;
      s.pt = e.timeStamp;
    }
    place(s.dx, s.dy, false);
    const side: Side | null = s.dx > 22 ? "right" : s.dx < -22 ? "left" : null;
    if (side !== s.side) {
      s.side = side;
      onLean(side);
    }
  };

  const up = (e: ReactPointerEvent<HTMLDivElement>) => {
    const s = drag.current;
    if (!s.on || e.pointerId !== s.id) return;
    s.on = false;
    const far = Math.abs(s.dx) > Math.min(120, width() * 0.3);
    const flick = Math.abs(s.vx) > 0.5 && Math.abs(s.dx) > 36 && Math.sign(s.vx) === Math.sign(s.dx);
    if (e.type !== "pointercancel" && (far || flick)) {
      fling(s.dx < 0 ? "left" : "right");
    } else {
      s.side = null;
      s.dx = 0;
      s.dy = 0;
      onLean(null);
      place(restX(), 0, true);
    }
  };

  return (
    <div className="card-enter">
      <div
        ref={el}
        className={className ? `card ${className}` : "card"}
        style={{ "--tone": C[toneOf(card.art)] } as CSSProperties}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        aria-hidden="true"
      >
        {children ?? <Art art={card.art} />}
        <div className="stamp stamp-left">{card.left.label}</div>
        <div className="stamp stamp-right">{card.right.label}</div>
      </div>
    </div>
  );
});
