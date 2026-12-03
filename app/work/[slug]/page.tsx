import Link from "next/link";
import { notFound } from "next/navigation";
import { all } from "@/data/projects";
import BackLink from "@/components/BackLink";
import { ProjectMark } from "@/components/CompanyLogo";
import DepthReader from "@/components/DepthReader";

// Long case studies let the reader choose how deep to go (2, 5 or 8 minutes).
const depthSlugs = ["aegis", "bmw-idrive"];

export function generateStaticParams() {
  return all.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = all.find((x) => x.slug === slug);
  return p ? { title: `${p.company} — Akshay Bhatnagar`, description: p.title } : {};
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

  const hasDepth = depthSlugs.includes(p.slug);
  const shots = hasDepth ? (p.gallery ?? p.images) : p.images;

  const Block = ({ s }: { s: NonNullable<typeof p.deep>[number] }) => (
    <section className="grid gap-4 border-t border-line pt-8 md:grid-cols-[1fr_2fr]">
      <h2 className="label text-muted">{s.title}</h2>
      <div>
        {s.body && <p className="max-w-[62ch] text-lg leading-relaxed">{s.body}</p>}
        {s.images && (
          <div className={`${s.body ? "mt-6" : ""} grid gap-4 ${s.images.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {s.images.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt={`${p.company}: ${s.title} ${i + 1}`} loading="lazy" className="w-full rounded-xl bg-surface" />
            ))}
          </div>
        )}
      </div>
    </section>
  );

  const summaryAndCover = (
    <>
      {summary.length > 0 && (
        <section aria-label="Summary" className="grid gap-x-10 gap-y-8 py-12 md:grid-cols-2">
          {summary.map(([k, v]) => (
            <div key={k}>
              <h2 className="label text-muted">{k}</h2>
              <p className={k === "Result" ? "display mt-3 max-w-[30ch] text-[clamp(1.375rem,2.2vw,1.75rem)]" : "mt-3 max-w-[48ch] text-lg leading-relaxed"}>{v}</p>
            </div>
          ))}
        </section>
      )}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.cover} alt={`${p.company} cover`} className="aspect-[16/9] w-full rounded-2xl bg-surface object-cover" style={{ objectPosition: p.pos ?? "50% 50%" }} />
    </>
  );

  const sections = (
    <div className="mt-14 space-y-12">
      {p.sections.map((s) => <Block key={s.title} s={s} />)}
    </div>
  );

  const deep = p.deep && (
    <div className="mt-12 space-y-12">
      {p.deep.map((s) => <Block key={s.title} s={s} />)}
    </div>
  );

  const links = p.links && (
    <p className="mt-12 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-8 text-sm">
      {p.links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="link">{l.label} ↗</a>
      ))}
    </p>
  );

  // Mockups and renders only. Used as the 2 minute view and as the gallery at the end.
  const gallery = shots.length > 0 && (
    <div className={hasDepth ? "mt-10 columns-1 gap-4 md:columns-2 [&>img]:mb-4" : "mt-14 grid gap-4 md:grid-cols-2"}>
      {shots.map((src, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={src} src={src} alt={`${p.company} screen ${i + 1}`} loading="lazy" className="w-full break-inside-avoid rounded-xl bg-surface" />
      ))}
    </div>
  );

  return (
    <article className="wrap pt-14 sm:pt-20">
      <BackLink>← Back</BackLink>
      <p className="label mt-8 text-muted">{p.company}{p.year ? ` · ${p.year}` : ""}</p>
      <h1 className="display mt-4 max-w-[20ch] text-[clamp(1.75rem,3.2vw,2.5rem)]">{p.title}</h1>

      <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-line py-6 lg:grid-cols-4">
        {p.facts.map((f) => (
          <div key={f.label}>
            <dt className="label text-muted">{f.label}</dt>
            <dd className="mt-1.5 text-sm">{f.value}</dd>
          </div>
        ))}
      </dl>

      {hasDepth ? (
        <DepthReader
          visual={gallery}
          standard={<>{summaryAndCover}{sections}</>}
          full={<>{summaryAndCover}{sections}{deep}<h2 className="label mt-14 text-muted">Showcase</h2>{gallery}{links}</>}
        />
      ) : (
        <>
          {summaryAndCover}
          {sections}
          {links}
          {gallery}
        </>
      )}

      <div className="mt-20 border-t border-line pt-8">
        <p className="label text-muted">Next project</p>
        <Link href={`/work/${next.slug}`} className="group -mx-4 mt-3 flex items-center gap-5 rounded-3xl p-4 transition-colors hover:bg-surface">
          <ProjectMark slug={next.slug} cover={next.cover} pos={next.pos} size={56} />
          <div className="min-w-0">
            <p className="display text-[clamp(1.5rem,2.6vw,2rem)]">{next.company} →</p>
            <p className="mt-1 truncate text-[15px] text-muted">{next.title}</p>
          </div>
        </Link>
      </div>
    </article>
  );
}
