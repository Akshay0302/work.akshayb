"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Vec = Record<"tx" | "ty" | "rx" | "ry" | "ix" | "iy", number>;
const zero = (): Vec => ({ tx: 0, ty: 0, rx: 0, ry: 0, ix: 0, iy: 0 });

// Cover photo with depth: the card tilts and drifts toward the cursor (a light magnetic pull),
// while the picture inside moves the opposite way, so it reads as layered. Eases back at rest.
export default function DepthPhoto({
  src = "/akshay-cover.jpg",
  alt = "Akshay Bhatnagar standing beside a Lucid Air",
  pos = "50% 22%",
  width = "16rem",
  stretch = true, // true: fill the height of the neighbouring column (home hero). false: fixed 4:5 card.
}: { src?: string; alt?: string; pos?: string; width?: string; stretch?: boolean }) {
  const box = useRef<HTMLDivElement>(null); // never transformed: stable measuring box
  const card = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!canHover || reduce || !box.current || !card.current || !inner.current) return;

    const b = box.current;
    const c = card.current;
    const img = inner.current;
    const target = zero();
    const cur = zero();
    let raf = 0;
    let running = false;

    const frame = () => {
      let settled = true;
      (Object.keys(target) as (keyof Vec)[]).forEach((k) => {
        cur[k] += (target[k] - cur[k]) * 0.12;
        if (Math.abs(target[k] - cur[k]) > 0.02) settled = false;
      });
      c.style.transform = `perspective(900px) translate3d(${cur.tx}px, ${cur.ty}px, 0) rotateX(${cur.rx}deg) rotateY(${cur.ry}deg)`;
      img.style.transform = `translate3d(${cur.ix}px, ${cur.iy}px, 0) scale(1.12)`;
      if (settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };

    const onMove = (e: MouseEvent) => {
      const r = b.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const reach = 110; // the pull starts a little outside the photo
      if (Math.abs(dx) < r.width / 2 + reach && Math.abs(dy) < r.height / 2 + reach) {
        const nx = Math.max(-1, Math.min(1, dx / (r.width / 2)));
        const ny = Math.max(-1, Math.min(1, dy / (r.height / 2)));
        Object.assign(target, { tx: nx * 14, ty: ny * 14, ry: nx * 9, rx: -ny * 7, ix: -nx * 12, iy: -ny * 12 });
      } else {
        Object.assign(target, zero());
      }
      kick();
    };
    const onLeave = () => {
      Object.assign(target, zero());
      kick();
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={box} className={`group relative ${stretch ? "lg:h-full" : ""}`} style={{ width: `min(100%, ${width})` }}>
      {/* Green glow under the card ("available" colour) */}
      <div aria-hidden className="absolute inset-x-5 -bottom-7 h-24 rounded-full bg-emerald-500/45 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
      <div ref={card} className={`relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-surface shadow-2xl will-change-transform ${stretch ? "lg:aspect-auto lg:h-full" : ""}`}>
        <div ref={inner} className="absolute inset-0 will-change-transform">
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(min-width: 1024px) 320px, 70vw"
            className="object-cover"
            style={{ objectPosition: pos }}
          />
        </div>
      </div>
    </div>
  );
}
