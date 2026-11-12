"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

const Ctx = createContext<{ x: MotionValue<number>; on: boolean } | null>(null);

export function HorizontalScroll({ children }: { children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [dist, setDist] = useState(0);
  const [on, setOn] = useState(false);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => (on ? -v * dist : 0));

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const measure = () => {
      const enabled = mq.matches && !reduce;
      setOn(enabled);
      if (track.current) setDist(enabled ? Math.max(0, track.current.scrollWidth - window.innerWidth) : 0);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, [reduce]);

  useEffect(() => {
    if (!on) return;
    const go = () => {
      const id = window.location.hash.slice(1);
      if (!id || !wrap.current || !track.current) return;
      const el = document.getElementById(id);
      if (el && track.current.contains(el)) {
        const left = el.getBoundingClientRect().left - track.current.getBoundingClientRect().left;
        window.scrollTo({ top: wrap.current.offsetTop + Math.min(left, dist), behavior: "smooth" });
      }
    };
    const t = setTimeout(go, 60);
    window.addEventListener("hashchange", go);
    return () => { clearTimeout(t); window.removeEventListener("hashchange", go); };
  }, [on, dist]);

  return (
    <Ctx.Provider value={{ x, on }}>
      <div ref={wrap} style={on ? { height: `calc(100vh + ${dist}px)` } : undefined}>
        <div className={on ? "sticky top-0 h-screen overflow-hidden" : ""}>
          <motion.div ref={track} style={{ x }} className={on ? "flex h-full w-max items-stretch" : "flex flex-col"}>
            {children}
          </motion.div>
          {on && (
            <motion.div aria-hidden className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-accent" style={{ scaleX: scrollYProgress }} />
          )}
        </div>
      </div>
    </Ctx.Provider>
  );
}

/** Image that drifts sideways inside its frame as the track moves. */
export function DriftImage({ src, alt, className = "", pos, eager = false, strength = 70 }: { src: string; alt: string; className?: string; pos?: string; eager?: boolean; strength?: number }) {
  const ctx = useContext(Ctx);
  const ref = useRef<HTMLDivElement>(null);
  const fallback = useMotionValue(0);
  const [box, setBox] = useState({ left: 0, width: 0, vw: 1 });

  useEffect(() => {
    const measure = () => {
      const el = ref.current;
      if (!el) return;
      let left = 0;
      let n: HTMLElement | null = el;
      while (n && !n.dataset.track) { left += n.offsetLeft; n = n.offsetParent as HTMLElement | null; }
      setBox({ left, width: el.offsetWidth, vw: window.innerWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 400);
    return () => { window.removeEventListener("resize", measure); clearTimeout(t); };
  }, [ctx?.on]);

  const x = useTransform(ctx?.x ?? fallback, (v) => {
    if (!ctx?.on) return 0;
    const centre = v + box.left + box.width / 2 - box.vw / 2;
    return (-centre / box.vw) * strength;
  });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img src={src} alt={alt} loading={eager ? "eager" : "lazy"} style={{ x, scale: 1.18, objectPosition: pos, transformOrigin: pos ? "50% 100%" : undefined }} className="h-full w-full object-cover will-change-transform" />
    </div>
  );
}
