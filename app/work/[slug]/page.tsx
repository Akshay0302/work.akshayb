import Link from "next/link";
import { notFound } from "next/navigation";
import { flagships } from "@/data/projects";

export function generateStaticParams() {
  return flagships.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = flagships.find((x) => x.slug === slug);
  return p ? { title: `${p.company}: ${p.title} — Akshay Bhatnagar`, description: p.problem } : {};
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const idx = flagships.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = flagships[idx];
  const next = flagships[(idx + 1) % flagships.length];

  return (
    <article className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
      <Link href="/#work" className="text-sm text-muted hover:text-fg">← All work</Link>
      <p className="label mt-8">{p.company} · {p.year}</p>
      <h1 className="mt-3 font-serif text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.05] tracking-tight max-w-[20ch]">{p.title}</h1>

      <section aria-label="Summary" className="mt-10 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2">
        {[
          ["Problem", p.problem],
          ["My role", p.role],
          ["Solution", p.solution],
          ["Result", p.result + (p.resultNote ? ` (${p.resultNote})` : "")],
        ].map(([k, v]) => (
          <div key={k} className="bg-surface p-6">
            <h2 className="label">{k}</h2>
            <p className="mt-2 leading-relaxed">{v}</p>
          </div>
        ))}
      </section>

      <dl className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {p.facts.map((f) => (
          <div key={f.label}>
            <dt className="label">{f.label}</dt>
            <dd className="mt-1 text-sm">{f.value}</dd>
          </div>
        ))}
      </dl>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.cover} alt={`${p.company} hero`} className="mt-10 w-full rounded-[20px] border border-line object-cover" />

      <section className="mt-16 border-t border-line pt-10" aria-labelledby="process-heading">
        <h2 id="process-heading" className="font-serif text-3xl">The full story</h2>
        <p className="mt-2 text-muted text-sm">Optional depth. The summary above has the essentials.</p>
        <div className="mt-8 grid gap-8 max-w-[760px]">
          {p.sections.map((s) => (
            <div key={s.title}>
              <h3 className="label">{s.title}</h3>
              <p className="mt-2 leading-relaxed">{s.body}</p>
            </div>
          ))}
          {p.links && (
            <ul className="flex flex-col gap-2 text-sm">
              {p.links.map((l) => (
                <li key={l.href}><a className="underline underline-offset-4" href={l.href} rel="noopener">{l.label} ↗</a></li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="mt-12 grid gap-4" aria-label="Project images">
        {p.images.map((src, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={src} src={src} alt={`${p.company} design ${i + 1}`} loading="lazy" className="w-full rounded-[16px] border border-line" />
        ))}
      </section>

      <nav aria-label="Next project" className="mt-16 border-t border-line pt-8">
        <p className="label">Next project</p>
        <Link href={`/work/${next.slug}`} className="mt-2 inline-block font-serif text-3xl hover:underline underline-offset-4">{next.company} →</Link>
      </nav>
    </article>
  );
}
