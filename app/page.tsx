import Link from "next/link";
import { flagships, archive } from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const best = [
  { title: "In-vehicle UX", proof: "Lucid Motors, BMW iDrive" },
  { title: "Mobile super-apps", proof: "Park+: booking, payments, design system" },
  { title: "Research-led design", proof: "14-user tests with real benchmarks" },
  { title: "AI-built prototypes", proof: "Figma MCP, Claude Code, Vercel" },
];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
      <section className="pt-10 sm:pt-16 pb-14 sm:pb-20">
        <h1 className="font-serif text-[clamp(2.75rem,8vw,6rem)] leading-[1.02] tracking-tight max-w-[14ch]">
          Product designer for mobile &amp; mobility.
        </h1>
        <p className="mt-6 max-w-[56ch] text-lg text-muted leading-relaxed">
          Currently at <span className="text-fg">Lucid Motors</span>. Previously BMW and Park+. 4+ years designing apps people use daily, then building them with AI.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className="rounded-full bg-fg text-bg px-6 py-3 text-sm hover:opacity-85 transition-opacity">See the work</a>
          <Link href="/about" className="rounded-full border border-line px-6 py-3 text-sm hover:bg-surface transition-colors">About me</Link>
        </div>
      </section>

      <section aria-labelledby="best-heading" className="border-t border-line py-10">
        <h2 id="best-heading" className="label">Best at</h2>
        <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {best.map((b) => (
            <li key={b.title}>
              <p className="font-serif text-2xl leading-snug">{b.title}</p>
              <p className="mt-1 text-sm text-muted">{b.proof}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="work" aria-labelledby="work-heading" className="border-t border-line pt-10 scroll-mt-6">
        <h2 id="work-heading" className="label">Selected work</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {flagships.map((p, i) => (
            <div key={p.slug} className={i === flagships.length - 1 && flagships.length % 2 === 1 ? "md:col-span-2 md:max-w-[calc(50%-12px)]" : ""}>
              <ProjectCard p={p} priority={i < 2} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="more-heading" className="mt-16 border-t border-line pt-10">
        <h2 id="more-heading" className="label">More work</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {archive.map((a) => (
            <li key={a.title} className="rounded-2xl bg-surface border border-line overflow-hidden">
              <div className="aspect-[4/3] bg-[#e9e8e3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.cover} alt={a.title} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <p className="font-medium text-sm">{a.title}{a.year ? <span className="text-muted font-normal"> · {a.year}</span> : null}</p>
                <p className="mt-1 text-xs text-muted leading-relaxed">{a.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ai-heading" className="mt-16 rounded-[24px] bg-fg text-bg p-8 sm:p-12">
        <h2 id="ai-heading" className="label !text-bg/60">How I build</h2>
        <p className="mt-4 font-serif text-3xl sm:text-4xl leading-snug max-w-[26ch]">
          I design in Figma, then turn it into working prototypes with AI.
        </p>
        <p className="mt-4 max-w-[60ch] text-bg/70 leading-relaxed">
          Figma, Figma MCP, Claude Code, Cursor, GitHub and Vercel. At Lucid, our team creates AI workflows that bring designs to life as code-ready prototypes.
        </p>
        <Link href="/ai" className="mt-6 inline-block rounded-full bg-bg text-fg px-6 py-3 text-sm hover:opacity-90 transition-opacity">See my workflow</Link>
      </section>
    </div>
  );
}
