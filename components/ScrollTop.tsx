"use client";

import { useEffect, useState } from "react";

// Sits in the bottom-right stack, directly above the theme button (same size, same right edge, 12px apart).
// Appears once you have scrolled a screen down. The row collapses to zero height when hidden, so it never leaves a gap.
export default function ScrollTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const go = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <div className={`grid transition-all duration-300 ${show ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"}`} aria-hidden={!show}>
      <div className="overflow-hidden">
        <div className="pb-3">
          <button
            type="button"
            onClick={go}
            aria-label="Scroll to top"
            tabIndex={show ? 0 : -1}
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-line bg-bg text-fg shadow-md transition-colors hover:bg-surface"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
