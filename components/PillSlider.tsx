"use client";

import { useRef, useState } from "react";
import { tick } from "@/lib/haptic";

export type Stop = { label: string; icon?: React.ReactNode };

const W = 160, H = 44, D = 32, PAD = 6;
const X0 = PAD + D / 2;
const SPAN = W - 2 * PAD - D;
const at = (d: number) => X0 + SPAN * d;
const near = (t: number, n: number) => Math.round(Math.min(1, Math.max(0, t)) * (n - 1));

// Shared pill slider: a coloured capsule grows behind a white knob. Used for the page theme and the
// case-study reading depth. Drag to move, release to settle on a stop; click, tap or arrow keys also work.
export default function PillSlider({
  t, stops, onPreview, onCommit, ariaLabel, valueText, labels = true, animate = false, className = "",
}: {
  t: number;
  stops: Stop[];
  onPreview: (t: number) => void;
  onCommit: (t: number) => void;
  ariaLabel: string;
  valueText: string;
  labels?: boolean;
  animate?: boolean; // ease the knob between stops (when the caller does not animate t itself)
  className?: string;
}) {
  const n = stops.length;
  const track = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState(false);
  const dragging = useRef(false);
  const lastT = useRef(t);
  const lastIdx = useRef(near(t, n));
  const active = near(t, n);
  const kx = at(Math.min(1, Math.max(0, t)));
  const ease = animate && !drag ? "left 200ms ease, width 200ms ease" : undefined;
  const detent = (i: number) => i / (n - 1);

  const fromPointer = (e: React.PointerEvent) => {
    const r = track.current!.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * W;
    return Math.min(1, Math.max(0, (x - X0) / SPAN));
  };
  const update = (v: number) => {
    lastT.current = v;
    const i = near(v, n);
    if (i !== lastIdx.current) { lastIdx.current = i; tick(); }
    onPreview(v);
  };
  const down = (e: React.PointerEvent) => {
    dragging.current = true;
    setDrag(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    lastIdx.current = active;
    update(fromPointer(e));
  };
  const move = (e: React.PointerEvent) => { if (dragging.current) update(fromPointer(e)); };
  const up = () => {
    if (!dragging.current) return;
    dragging.current = false;
    setDrag(false);
    onCommit(lastT.current);
  };
  const jump = (i: number) => { if (i !== active) tick(); lastIdx.current = i; onCommit(detent(i)); };
  const onKey = (e: React.KeyboardEvent) => {
    let i = active;
    if (e.key === "ArrowRight" || e.key === "ArrowUp") i = Math.min(n - 1, i + 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowDown") i = Math.max(0, i - 1);
    else if (e.key === "Home") i = 0;
    else if (e.key === "End") i = n - 1;
    else return;
    e.preventDefault();
    jump(i);
  };

  return (
    <div className={className} style={{ width: W }}>
      <div
        ref={track}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(t * 100)}
        aria-valuetext={valueText}
        onKeyDown={onKey}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        className="relative cursor-pointer touch-none select-none rounded-full bg-surface"
        style={{ width: W, height: H, boxShadow: "inset 0 0 0 1px var(--line)" }}
      >
        <div className="absolute rounded-full bg-accent" style={{ left: PAD, top: PAD, height: D, width: kx + D / 2 - PAD, transition: ease }} />
        {stops.map((s, i) => {
          const d = detent(i);
          const covered = Math.abs(t - d) < 0.16; // the knob is over it
          const filled = d <= t + 0.001;
          return (
            <span
              key={s.label}
              aria-hidden
              className={`absolute flex -translate-x-1/2 -translate-y-1/2 items-center justify-center transition-opacity ${covered ? "opacity-0" : "opacity-100"} ${filled ? "text-on-accent" : "text-muted"}`}
              style={{ left: at(d), top: H / 2 }}
            >
              {s.icon ?? <i className="block h-1.5 w-1.5 rounded-full bg-current opacity-60" />}
            </span>
          );
        })}
        <div className="absolute flex items-center justify-center rounded-full bg-white text-neutral-800 shadow-md" style={{ left: kx - D / 2, top: PAD, width: D, height: D, transition: ease }}>
          {stops[active].icon}
        </div>
      </div>
      {labels && (
        <div className="relative mt-1.5 h-4 text-xs text-muted" aria-hidden>
          {stops.map((s, i) => (
            <button
              key={s.label}
              type="button"
              tabIndex={-1}
              onClick={() => jump(i)}
              className={`absolute -translate-x-1/2 cursor-pointer whitespace-nowrap transition-colors ${i === active ? "font-medium text-fg" : "hover:text-fg"}`}
              style={{ left: at(detent(i)) }}
            >
              {s.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
