import WorkCard from "@/components/WorkCard";
import { all } from "@/data/projects";

export const metadata = { title: "Work — Akshay Bhatnagar", description: "All projects in one place: mobile apps, design systems, research and concepts." };

const summaries: Record<string, string> = {
  "lucid-motors": "In-car and mobile features for Lucid Air, Gravity and Midsize. Design system toolkit, 20% faster handoff.",
  "park-plus": "Car servicing, a homepage redesign and festive themes inside a car-owner super app. +20% engagement, +15% retention.",
  "bvam-ecommerce": "Responsive e-commerce for a backpack brand: a catalogue organised by use case, clear product cards and a best-sellers shelf.",
  "travel-website": "Responsive travel website for Sai Tour & Travel covering package discovery, inquiry and booking flows.",
  aegis: "A wrist-worn crypto wallet and companion app, designed in a four-day sprint. Red Dot Design Concept Award 2025.",
  "bmw-idrive": "Research-led iDrive concept: Focus Mode, simpler climate control and resizable widgets. Tested with 14 owners.",
};
const badges: Record<string, string> = { "lucid-motors": "NDA · public info only", aegis: "Red Dot 2025", "bmw-idrive": "SCAD project" };

// Every project together, no filters. Same order as the home page tabs.
export default function Work() {
  return (
    <div className="wrap pt-14 sm:pt-20">
      <p className="label text-muted">Work</p>
      <h1 className="display mt-5 max-w-[24ch] text-[clamp(1.75rem,3.2vw,2.5rem)]">All projects, in one place.</h1>
      <p className="mt-4 text-muted">{all.length} projects across mobile products, design systems, research and concept work.</p>

      <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {all.map((p) => (
          <WorkCard
            key={p.slug}
            href={`/work/${p.slug}`}
            company={p.company}
            year={p.year}
            title={p.title}
            summary={summaries[p.slug] ?? p.solution ?? p.hook}
            tags={p.tags}
            cover={p.cover}
            pos={p.pos}
            badge={badges[p.slug]}
          />
        ))}
      </div>
    </div>
  );
}
