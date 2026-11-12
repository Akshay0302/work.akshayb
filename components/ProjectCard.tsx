import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ p, priority = false }: { p: Project; priority?: boolean }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      className="group block rounded-[20px] bg-surface border border-line overflow-hidden transition-shadow hover:shadow-[0_10px_40px_-18px_rgba(0,0,0,0.35)]"
    >
      <div className="aspect-[16/10] overflow-hidden bg-[#e9e8e3]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.cover}
          alt={`${p.company}: ${p.title}`}
          loading={priority ? "eager" : "lazy"}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="label">{p.company} · {p.year}</span>
        </div>
        <h3 className="mt-3 font-serif text-2xl leading-snug">{p.title}</h3>
        <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">{p.problem}</p>
        <p className="mt-4 text-sm"><span className="font-medium">Result:</span> {p.result}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {p.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">{t}</li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
