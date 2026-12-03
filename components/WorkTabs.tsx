"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import WorkCard from "./WorkCard";
import HoverPreview from "./HoverPreview";
import { Building, Sparkle, Award, Archive } from "./Icons";

type Card = React.ComponentProps<typeof WorkCard>;
type Row = { slug: string; company: string; title: string; meta: string; cover: string };
export type Tab = { id: string; label: string; icon: "building" | "sparkle" | "award" | "archive"; cards?: Card[]; rows?: Row[] };

const icons = { building: Building, sparkle: Sparkle, award: Award, archive: Archive };

// Pill tabs with icon + count, as in the reference. Content fades in on switch.
export default function WorkTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const current = tabs.find((t) => t.id === active)!;

  // Coming back from a case study should reopen the tab you were on.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("work-tab");
      if (saved && tabs.some((t) => t.id === saved)) setActive(saved);
    } catch {}
  }, [tabs]);
  const choose = (id: string) => {
    setActive(id);
    try { sessionStorage.setItem("work-tab", id); } catch {}
  };

  return (
    <div>
      <div role="tablist" aria-label="Selected work" className="flex flex-wrap gap-3">
        {tabs.map((t) => {
          const Icon = icons[t.icon];
          const count = (t.cards?.length ?? 0) + (t.rows?.length ?? 0);
          const on = t.id === active;
          return (
            <button
              key={t.id}
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={on}
              aria-controls={`panel-${t.id}`}
              onClick={() => choose(t.id)}
              className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-5 py-3.5 text-[15px] font-medium transition-colors ${
                on ? "bg-fg text-bg" : "bg-surface text-muted hover:text-fg"
              }`}
            >
              <Icon />
              {t.label}
              <span className="mono text-xs opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <div key={current.id} id={`panel-${current.id}`} role="tabpanel" aria-labelledby={`tab-${current.id}`} className="fade-in mt-10">
        {current.cards && (
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {current.cards.map((c) => (
              <WorkCard key={c.href} {...c} />
            ))}
          </div>
        )}
        {current.rows && (
          <ul>
            {current.rows.map((r) => (
              <li key={r.slug}>
                <HoverPreview src={r.cover}>
                  <Link href={`/work/${r.slug}`} className="group -mx-3 grid grid-cols-[1fr_auto] items-baseline gap-4 rounded-2xl px-3 py-5 transition-colors hover:bg-surface md:grid-cols-[220px_1fr_auto]">
                    <span className="font-medium">{r.company}</span>
                    <span className="hidden text-muted md:block">{r.title}</span>
                    <span className="mono text-sm text-muted transition-colors group-hover:text-fg">{r.meta} →</span>
                  </Link>
                </HoverPreview>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
