"use client";

import { useState } from "react";
import PillSlider from "./PillSlider";
import { PageIcon, BookIcon, BooksIcon } from "./Icons";

const stops = [
  { label: "2 min", icon: <PageIcon /> },
  { label: "5 min", icon: <BookIcon /> },
  { label: "8 min", icon: <BooksIcon /> },
];
const hints = [
  "Just the mockups and renders.",
  "The summary and the key sections.",
  "The full write-up: process, every screen and the showcase.",
];

// For long case studies: choose how deep to read. Same pill slider as the theme control.
export default function DepthReader({ visual, standard, full }: { visual: React.ReactNode; standard: React.ReactNode; full: React.ReactNode }) {
  const [t, setT] = useState(0.5);
  const i = Math.round(t * 2);
  return (
    <>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-line pb-8">
        <div className="min-w-0 flex-1 basis-64">
          <p className="label text-muted">How long do you have?</p>
          <p className="mt-1 text-sm text-muted" aria-live="polite">{hints[i]}</p>
        </div>
        <PillSlider t={t} stops={stops} onPreview={setT} onCommit={(v) => setT(Math.round(v * 2) / 2)} ariaLabel="Reading depth" valueText={`${stops[i].label} read`} animate className="shrink-0" />
      </div>
      <div key={i} className="fade-in">{i === 0 ? visual : i === 1 ? standard : full}</div>
    </>
  );
}
