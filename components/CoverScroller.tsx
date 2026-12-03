"use client";

import { useEffect, useRef } from "react";

type Cover = { src: string; pos?: string };

const fade = "linear-gradient(to bottom, transparent 0%, black 25%, black 45%, transparent 100%)";

// Full-bleed band of covers that melts into the page background: it fades out at the top and bottom,
// so there is no hard edge. Square tiles, dimmed. It drifts slowly and shifts sideways as you scroll.
export default function CoverScroller({ covers }: { covers: Cover[] }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      if (track.current) track.current.style.transform = `translate3d(${-Math.min(window.scrollY * 0.4, 400)}px, 0, 0)`;
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Three copies, drifting by exactly one copy, loops seamlessly and always fills wide screens.
  const row = [...covers, ...covers, ...covers];

  return (
    <div
      aria-hidden
      className="pointer-events-none relative h-[200px] w-full overflow-hidden opacity-[0.5]"
      style={{ maskImage: fade, WebkitMaskImage: fade }}
    >
      <div ref={track} className="will-change-transform" style={{ width: "max-content" }}>
        <div className="marquee-l flex w-max">
          {row.map((c, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={c.src}
              alt=""
              loading="lazy"
              className="h-[200px] w-[280px] shrink-0 object-cover"
              style={{ objectPosition: c.pos ?? "50% 50%" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
