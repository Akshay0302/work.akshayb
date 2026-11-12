import Link from "next/link";
import { notFound } from "next/navigation";
import { all } from "@/data/projects";
import { ParallaxImage, Reveal } from "@/components/Motion";

export function generateStaticParams() {
  return all.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = all.find((x) => x.slug === slug);
  return p ? { title: `${p.company} — Akshay Bhatnagar`, description: p.hook } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = all.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = all[idx];
  const next = all[(idx + 1) % all.length];
  const summary = [
    ["Problem", p.problem],
    ["Role", p.role],
    ["Solution", p.solution],
    ["Result", p.result ? p.result + (p.resultNote ? `. ${p.resultNote}` : "") : undefined],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <article>
      <header className="px-5 sm:px-8 pt-32 sm:pt-40">
        <p className="label text-muted">{p.kind}{p.year ? ` — ${p.year}` : ""}</p>
        <h1 className="display mt-4 max-w-[14ch] text-[clamp(3rem,10vw,10rem)]">{p.hook}</h1>
        <p className="mt-6 max-w-[48ch] text-lg text-muted">{p.title}</p>
      </header>

      <div className="mt-12 px-5 sm:px-8">
        <ParallaxImage src={p.cover} pos={p.pos} alt={`${p.company} cover`} eager strength={7} className="aspect-[4/3] rounded-2xl bg-surface md:aspect-[21/9]" />
      </div>

      <dl className="mt-8 grid grid-cols-2 gap-6 border-b border-line px-5 pb-8 sm:px-8 lg:grid-cols-4">
        {p.facts.map((f) => (
          <div key={f.label}>
            <dt className="label text-muted">{f.label}</dt>
            <dd className="mt-1.5 text-sm">{f.value}</dd>
          </div>
        ))}
      </dl>

      {summary.length > 0 && (
        <section aria-label="Summary" className="grid gap-x-6 gap-y-10 px-5 py-16 sm:px-8 md:grid-cols-2">
          {summary.map(([k, v]) => (
            <Reveal key={k}>
              <h2 className="label text-muted">{k}</h2>
              <p className={k === "Result" ? "display mt-3 text-[clamp(1.75rem,3vw,2.75rem)] leading-[1.05] text-accent" : "mt-3 max-w-[46ch] text-lg leading-relaxed"}>{v}</p>
            </Reveal>
          ))}
        </section>
      )}

      {p.links && (
        <ul className="flex flex-wrap gap-x-8 gap-y-3 px-5 sm:px-8 pb-12">
          {p.links.map((l) => (
            <li key={l.href}><a className="label border-b border-current pb-1 hover:text-accent" href={l.href} target="_blank" rel="noopener noreferrer">{l.label} ↗</a></li>
          ))}
        </ul>
      )}

      <section aria-label="Project images" className="grid gap-4 px-5 sm:px-8 md:grid-cols-2">
        {p.images.map((src, i) => (
          <Reveal key={src} className={i % 3 === 0 ? "md:col-span-2" : ""}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={`${p.company} design ${i + 1}`} loading="lazy" className="w-full rounded-2xl bg-surface" />
          </Reveal>
        ))}
      </section>

      <section aria-labelledby="story-h" className="mt-24 grid gap-10 border-t border-line px-5 pt-6 sm:px-8 md:grid-cols-12">
        <h2 id="story-h" className="label md:col-span-4">The details</h2>
        <div className="grid gap-10 md:col-span-7 md:col-start-6">
          {p.sections.map((s) => (
            <Reveal key={s.title}>
              <h3 className="display text-3xl">{s.title}</h3>
              <p className="mt-3 max-w-[58ch] leading-relaxed text-muted">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <nav aria-label="Next project" className="mt-32 px-5 sm:px-8">
        <Link href={`/work/${next.slug}`} className="group block border-t border-line pt-6">
          <p className="label text-muted">Next — {next.company}</p>
          <p className="display mt-3 text-[clamp(2.5rem,8vw,8rem)] group-hover:italic">{next.hook} →</p>
        </Link>
      </nav>
    </article>
  );
}
