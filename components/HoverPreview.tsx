"use client";

import { useState } from "react";

// Wraps a row; while the mouse is over it, a thumbnail follows the cursor.
// Mouse-only (touch devices never fire mousemove), hidden below the md breakpoint.
export default function HoverPreview({ src, children, className = "" }: { src: string; children: React.ReactNode; className?: string }) {
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);
  return (
    <div className={className} onMouseMove={(e) => setPos({ x: e.clientX, y: e.clientY })} onMouseLeave={() => setPos(null)}>
      {children}
      {pos && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          aria-hidden
          className="fade-in pointer-events-none fixed z-40 hidden aspect-[4/3] w-60 rounded-xl bg-surface object-cover shadow-2xl md:block"
          style={{ left: pos.x + 28, top: pos.y - 90 }}
        />
      )}
    </div>
  );
}
