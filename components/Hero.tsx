"use client";
import { useEffect } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";

type Float = { src: string; alt: string; cls: string; speed: number; depth: number; rotate: number };

function FloatImage({ f, i, scrollY, mx, my, reduce }: { f: Float; i: number; scrollY: MotionValue<number>; mx: MotionValue<number>; my: MotionValue<number>; reduce: boolean }) {
  const sy = useTransform(scrollY, [0, 900], [0, -f.speed]);
  const px = useTransform(mx, (v) => v * f.depth);
  const y = useTransform(my, (v) => v * f.depth);
  const x = useTransform([sy, px], ([a, b]) => (a as number) + (b as number));
  return (
    <motion.div
      className={`absolute overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl ${f.cls}`}
      style={reduce ? { rotate: f.rotate } : { x, y, rotate: f.rotate }}
      initial={reduce ? false : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, delay: 0.5 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={f.src} alt={f.alt} className="h-full w-full object-cover" />
    </motion.div>
  );
}

export default function Hero({ floats }: { floats: Float[] }) {
  const reduce = !!useReducedMotion();
  const { scrollY } = useScroll();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 50, damping: 18 });
  const my = useSpring(rawY, { stiffness: 50, damping: 18 });
  const nameX = useTransform(scrollY, [0, 900], [0, 160]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5);
      rawY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, rawX, rawY]);

  const line = (text: string, delay: number, extra = "") => (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span
        className={`block ${extra}`}
        initial={reduce ? false : { y: "105%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {text}
      </motion.span>
    </span>
  );

  return (
    <section className="relative h-[100svh] min-h-[640px] w-screen shrink-0 overflow-hidden md:h-full md:min-h-0" aria-label="Introduction">
      <div className="absolute inset-0" aria-hidden={false}>
        {floats.map((f, i) => (
          <FloatImage key={f.src} f={f} i={i} scrollY={scrollY} mx={mx} my={my} reduce={reduce} />
        ))}
      </div>

      <motion.h1
        style={reduce ? undefined : { x: nameX }}
        className="display pointer-events-none relative z-10 px-4 sm:px-7 pt-[24svh] sm:pt-[110px] text-[21.5vw] sm:text-[22vw] uppercase text-white mix-blend-difference"
      >
        {line("Akshay", 0.1)}
        {line("Bhatnagar", 0.22, "italic")}
      </motion.h1>

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 px-5 sm:px-8 pb-7">
        <motion.dl
          className="label grid grid-cols-[auto_auto] gap-x-6 gap-y-1.5"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <dt className="text-muted">Role</dt><dd>Product designer</dd>
          <dt className="text-muted">Now</dt><dd>Lucid Motors</dd>
          <dt className="text-muted">Before</dt><dd>Park+</dd>
          <dt className="text-muted">Builds with</dt><dd>Figma + AI</dd>
        </motion.dl>
        <a href="#work" className="label hidden sm:block hover:text-accent">Scroll →</a>
      </div>
    </section>
  );
}
