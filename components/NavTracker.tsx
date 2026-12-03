"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const key = (p: string) => `scroll:${p}`;

// Remembers where you were on each page so Back returns to the same spot.
// - Clicking an internal link saves the current scroll position for the page you leave.
// - Back / forward (browser buttons or the in-page Back link) restores that position.
// - Flags that you have navigated inside the site, so the in-page Back link knows it can go back.
export default function NavTracker() {
  const pathname = usePathname();
  const cur = useRef(pathname);
  const lastY = useRef(0);
  const popped = useRef(false);
  const first = useRef(true);

  useEffect(() => {
    try { history.scrollRestoration = "manual"; } catch {}
    const save = (p: string, y: number) => {
      try { sessionStorage.setItem(key(p), String(Math.round(y))); } catch {}
    };
    const onScroll = () => {
      if (window.location.pathname === cur.current) lastY.current = window.scrollY;
    };
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (a && a.origin === window.location.origin && a.pathname !== window.location.pathname) save(cur.current, window.scrollY);
    };
    let timer: ReturnType<typeof setTimeout>;
    const onPop = () => {
      save(cur.current, lastY.current);
      popped.current = true;
      clearTimeout(timer);
      timer = setTimeout(() => (popped.current = false), 1500); // same-page hash moves never reach the effect below
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPop);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPop);
      document.removeEventListener("click", onClick, true);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    cur.current = pathname;
    if (first.current) {
      first.current = false;
      return;
    }
    try { sessionStorage.setItem("internal-nav", "1"); } catch {}
    if (popped.current) {
      popped.current = false;
      let y = 0;
      try { y = Number(sessionStorage.getItem(key(pathname))) || 0; } catch {}
      if (y > 0) {
        // The page may still be growing (images, tabs), so retry for a moment until the position holds.
        let n = 0;
        const tick = () => {
          window.scrollTo(0, y);
          if (Math.abs(window.scrollY - y) > 2 && n++ < 45) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    } else {
      lastY.current = 0;
    }
  }, [pathname]);

  return null;
}
