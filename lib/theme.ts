import { useSyncExternalStore } from "react";

// Theme dial state. t = 0 Light, 0.5 Warm, 1 Dark. While dragging, colors are blended live
// (data-theme="custom" plus inline CSS variables). On release the dial snaps to the nearest
// named theme, so every resting state keeps the AA-checked colors from globals.css.
// Keep the stop values in sync with globals.css.

type C = [number, number, number, number];
type Stop = { bg: C; surface: C; fg: C; muted: C; line: C; accent: C; on: C };

const stops: Stop[] = [
  { bg: [250, 250, 248, 1], surface: [240, 239, 234, 1], fg: [21, 21, 21, 1], muted: [95, 94, 88, 1], line: [21, 21, 21, 0.12], accent: [29, 78, 216, 1], on: [255, 255, 255, 1] }, // light
  { bg: [243, 236, 223, 1], surface: [233, 223, 204, 1], fg: [43, 33, 24, 1], muted: [107, 91, 74, 1], line: [43, 33, 24, 0.16], accent: [168, 67, 31, 1], on: [255, 255, 255, 1] }, // warm
  { bg: [14, 14, 15, 1], surface: [25, 25, 27, 1], fg: [242, 240, 234, 1], muted: [163, 161, 153, 1], line: [242, 240, 234, 0.14], accent: [122, 168, 255, 1], on: [14, 14, 15, 1] }, // dark
];

export const detents = [0, 0.5, 1] as const;
export const themeNames = ["light", "warm", "dark"] as const;
export const nearest = (t: number) => (t < 0.25 ? 0 : t < 0.75 ? 1 : 2);

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
const lerp = (a: C, b: C, u: number): C => a.map((v, i) => v + (b[i] - v) * u) as C;
const css = (c: C) => `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${+c[3].toFixed(3)})`;
const smooth = (x: number) => x * x * (3 - 2 * x);

const VARS = ["--bg", "--surface", "--fg", "--muted", "--line", "--accent", "--on-accent"];

function colorsAt(t: number): Record<string, string> {
  const i = t < 0.5 ? 0 : 1;
  const from = stops[i];
  const to = stops[i + 1];
  const u = (t - i * 0.5) / 0.5;
  // Text flips between dark ink and light ink partway through Warm -> Dark, instead of fading through grey.
  const textU = i === 1 ? smooth(clamp((u - 0.4) / 0.2)) : u;
  return {
    "--bg": css(lerp(from.bg, to.bg, u)),
    "--surface": css(lerp(from.surface, to.surface, u)),
    "--line": css(lerp(from.line, to.line, u)),
    "--accent": css(lerp(from.accent, to.accent, u)),
    "--fg": css(lerp(from.fg, to.fg, textU)),
    "--muted": css(lerp(from.muted, to.muted, textU)),
    "--on-accent": css(lerp(from.on, to.on, textU)),
  };
}

function paint(t: number, final: boolean) {
  const el = document.documentElement;
  if (final) {
    VARS.forEach((v) => el.style.removeProperty(v));
    el.style.removeProperty("color-scheme");
    el.removeAttribute("data-dragging");
    el.removeAttribute("data-logo");
    el.setAttribute("data-theme", themeNames[nearest(t)]);
    return;
  }
  el.setAttribute("data-theme", "custom");
  el.setAttribute("data-dragging", "");
  el.setAttribute("data-logo", t > 0.7 ? "dark" : "light");
  const vars = colorsAt(t);
  Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v));
  el.style.colorScheme = t > 0.75 ? "dark" : "light";
}

let current = 0;
let inited = false;
let anim = 0;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());

function init() {
  if (inited || typeof document === "undefined") return;
  inited = true;
  const n = document.documentElement.getAttribute("data-theme");
  current = n === "warm" ? 0.5 : n === "dark" ? 1 : 0;
}

export function previewTheme(v: number) {
  init();
  cancelAnimationFrame(anim);
  current = clamp(v);
  paint(current, false);
  emit();
}

// Snap to the nearest theme with a short ease, then save the named theme.
export function commitTheme(v: number) {
  init();
  cancelAnimationFrame(anim);
  const from = clamp(v);
  const idx = nearest(from);
  const to = detents[idx];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dur = reduce ? 0 : 240;
  const start = performance.now();
  const step = (now: number) => {
    const p = dur ? Math.min(1, (now - start) / dur) : 1;
    const e = 1 - Math.pow(1 - p, 3);
    current = from + (to - from) * e;
    if (p < 1) {
      paint(current, false);
      emit();
      anim = requestAnimationFrame(step);
    } else {
      current = to;
      paint(current, true);
      emit();
      try {
        localStorage.setItem("theme", themeNames[idx]);
      } catch {}
    }
  };
  anim = requestAnimationFrame(step);
}

export function useThemeT() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => {
      init();
      return current;
    },
    () => 0,
  );
}
