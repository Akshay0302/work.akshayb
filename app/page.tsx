import Link from "next/link";
import Hero from "@/components/Hero";
import WorkTabs, { type Tab } from "@/components/WorkTabs";
import { all, others } from "@/data/projects";
import { results } from "@/data/profile";

const get = (slug: string) => all.find((p) => p.slug === slug)!;

function card(slug: string, summary: string, badge?: string) {
  const p = get(slug);
  return { href: `/work/${p.slug}`, company: p.company, year: p.year, title: p.title, summary, tags: p.tags, cover: p.cover, pos: p.pos, badge };
}

const tabs: Tab[] = [
  {
    id: "professional",
    label: "Professional",
    icon: "building",
    cards: [
      card("lucid-motors", "In-car and mobile features for Lucid Air, Gravity and Midsize. Design system toolkit, 20% faster handoff.", "NDA · public info only"),
      card("park-plus", "Car servicing, a homepage redesign and festive themes inside a car-owner super app. +20% engagement, +15% retention."),
      card("bvam-ecommerce", "Responsive e-commerce for a backpack brand: a catalogue organised by use case, clear product cards and a best-sellers shelf."),
      card("travel-website", "Responsive travel website for Sai Tour & Travel covering package discovery, inquiry and booking flows."),
    ],
  },
  {
    id: "awards",
    label: "Awards & research",
    icon: "award",
    cards: [
      card("aegis", "A wrist-worn crypto wallet and companion app, designed in a four-day sprint. Red Dot Design Concept Award 2025.", "Red Dot 2025"),
      card("bmw-idrive", "Research-led iDrive concept: Focus Mode, simpler climate control and resizable widgets. Tested with 14 owners.", "SCAD project"),
    ],
  },
  {
    id: "earlier",
    label: "Earlier work",
    icon: "archive",
    rows: others
      .filter((p) => p.slug !== "travel-website")
      .map((p) => ({ slug: p.slug, company: p.company, title: p.title, meta: p.year || p.kind, cover: p.cover })),
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      <section id="work" aria-labelledby="work-h" className="wrap pb-8">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="work-h" className="display text-2xl">Selected work</h2>
          <Link href="/work" className="link text-[15px] text-muted">View all work →</Link>
        </div>
        <div className="mt-8">
          <WorkTabs tabs={tabs} />
        </div>
      </section>

      <section aria-labelledby="results-h" className="wrap mt-24">
        <h2 id="results-h" className="display text-2xl">Results at a glance</h2>
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-line pt-8 lg:grid-cols-4">
          {results.map((r) => (
            <div key={r.value}>
              <dt className="text-[clamp(1.75rem,3vw,2.5rem)] font-semibold tracking-tight">{r.value}</dt>
              <dd className="mt-2 text-[15px]">{r.label}</dd>
              <dd className="mt-1 text-sm text-muted">{r.note}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
