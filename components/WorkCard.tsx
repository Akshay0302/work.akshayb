import Link from "next/link";

type Props = {
  href: string;
  company: string;
  year: string;
  title: string;
  summary: string;
  tags: string[];
  cover?: string;
  pos?: string;
  badge?: string;
  panel?: string; // typographic panel shown when there is no image
};

// One card = one mini case study: where, when, what, and the headline result.
export default function WorkCard({ href, company, year, title, summary, tags, cover, pos, badge, panel }: Props) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover}
            alt={`${company} — ${title}`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            style={{ objectPosition: pos ?? "50% 50%" }}
          />
        ) : (
          <div className="flex h-full items-end p-6">
            <span className="display text-[clamp(1.75rem,3vw,2.25rem)]">{panel}</span>
          </div>
        )}
        {badge && (
          <span className="label absolute left-4 top-4 rounded-full bg-bg px-3 py-1.5 text-fg">{badge}</span>
        )}
      </div>
      <p className="label mt-5 text-muted">
        {company} · {year}
      </p>
      <h3 className="-mx-2 mt-2 w-fit rounded-lg px-2 py-0.5 text-xl font-medium leading-snug transition-colors group-hover:bg-surface">{title}</h3>
      <p className="mt-2 max-w-[52ch] text-muted">{summary}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {tags.map((t) => (
          <li key={t} className="label rounded-full border border-line px-3 py-1 text-muted">{t}</li>
        ))}
      </ul>
    </Link>
  );
}
