"use client";

import { useEffect, useRef, useState } from "react";
import ThemeSlider from "./ThemeSlider";
import ScrollTop from "./ScrollTop";
import Clock from "./Clock";
import { HalfCircle, ClockIcon, Sun, Moon, Refresh } from "./Icons";
import { useThemeT, commitTheme, nearest } from "@/lib/theme";

const names = ["Light", "Warm", "Dark"];

// Just a button until tapped. Tap it and a small card opens: Dubai time, the current theme, and the slider.
export default function ThemeDock() {
  const [open, setOpen] = useState(false);
  const t = useThemeT();
  const active = nearest(t);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onClick = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  // Refresh = back to whatever your device prefers.
  const reset = () => commitTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? 1 : 0);

  return (
    <div ref={ref} className="fixed right-5 z-50 flex flex-col items-end" style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}>
      {open && (
        <div
          role="dialog"
          aria-label="Choose the page theme"
          className="fade-in mb-3 w-[min(19rem,calc(100vw-2.5rem))] rounded-[1.75rem] border border-line bg-bg p-5"
          style={{ boxShadow: "0 28px 70px -14px rgba(16,185,129,0.5), 0 4px 18px rgba(0,0,0,0.08)" }}
        >
          <div className="flex items-start justify-between">
            <p className="text-2xl font-semibold tracking-tight">Dubai, UAE</p>
            <button type="button" onClick={reset} aria-label="Reset to my device theme" title="Reset to my device theme" className="-mr-1.5 -mt-1 cursor-pointer rounded-xl p-2 text-muted transition-colors hover:bg-surface hover:text-fg">
              <Refresh />
            </button>
          </div>

          <ul className="mt-3 space-y-2.5 text-[15px] text-muted">
            <li className="flex items-center gap-3">
              <ClockIcon />
              <span className="mono"><Clock /></span>
            </li>
            <li className="flex items-center gap-3">
              {active === 2 ? <Moon /> : <Sun />}
              <span>{names[active]} theme</span>
            </li>
          </ul>

          <p className="mt-6 text-sm text-muted">Pick your light</p>
          <ThemeSlider className="mt-3" />
        </div>
      )}
      <ScrollTop />
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="Choose the page theme"
        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-bg shadow-md transition-transform hover:scale-105"
      >
        <HalfCircle />
      </button>
    </div>
  );
}
