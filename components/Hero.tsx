import Link from "next/link";
import CopyEmail from "./CopyEmail";
import CompanyLogo from "./CompanyLogo";
import DepthPhoto from "./DepthPhoto";
import HoverPreview from "./HoverPreview";
import { LinkedIn, Doc } from "./Icons";
import { profile, experience } from "@/data/profile";
import { all } from "@/data/projects";

const bySlug = (slug: string) => all.find((p) => p.slug === slug)!;

// Experience row -> tile text, year shown, and the case study its hover thumbnail / link points to.
const rowMeta: Record<string, { tile: string; year: string; slug: string }> = {
  "Lucid Motors": { tile: "L", year: "2025", slug: "lucid-motors" },
  "Park+": { tile: "P+", year: "2022", slug: "park-plus" },
  "BVAM Enterprise Travel Backpack": { tile: "B", year: "2021", slug: "bvam-ecommerce" },
  "Sai Tour & Travel": { tile: "S", year: "2021", slug: "travel-website" },
};

// One top section: photo, headline and Experience all in one view. (The scrolling cover band is
// paused; components/CoverScroller.tsx is still here to bring it back.)
export default function Hero() {
  return (
    <section className="relative">
      <div className="wrap relative z-10 grid gap-x-12 gap-y-10 pb-14 pt-8 lg:items-stretch lg:grid-cols-[16rem_minmax(0,1fr)_minmax(0,24rem)]">
        <div>
          <DepthPhoto />
        </div>

        <div className="fade-in flex flex-col justify-between gap-7">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-3.5 py-1.5 text-sm text-muted">
            <span aria-hidden className="h-2 w-2 rounded-full bg-emerald-500" />
            {profile.relocation}
          </p>

          <div>
            <h1 className="display max-w-[24ch] text-[clamp(1.625rem,2.3vw,2.125rem)]">
              Hi, I&rsquo;m Akshay. {profile.headline}
            </h1>
            <p className="mt-3 max-w-[46ch] text-[clamp(1rem,1.3vw,1.1875rem)] leading-snug text-muted">{profile.sub}</p>
          </div>

          <ul className="-ml-3 flex flex-wrap items-center gap-1 text-[17px] text-muted">
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 rounded-xl px-3 py-2 transition-colors hover:bg-surface hover:text-fg">
                <LinkedIn /> LinkedIn
              </a>
            </li>
            <li>
              <CopyEmail email={profile.email} className="rounded-xl px-3 py-2 transition-colors hover:bg-surface hover:text-fg" icon />
            </li>
            <li>
              <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 rounded-xl px-3 py-2 transition-colors hover:bg-surface hover:text-fg">
                <Doc /> Resume
              </a>
            </li>
          </ul>
        </div>

        <div className="fade-in" style={{ animationDelay: "0.08s" }}>
          <h2 className="display text-xl">Experience</h2>
          <ol className="mt-3">
            {experience.map((e) => {
              const m = rowMeta[e.company];
              const p = bySlug(m.slug);
              return (
                <li key={e.company} className="border-b border-line last:border-0">
                  <HoverPreview src={p.cover}>
                    <Link href={`/work/${m.slug}`} className="group -mx-3 flex items-center gap-3.5 rounded-2xl px-3 py-3.5 transition-colors hover:bg-surface">
                      <CompanyLogo name={e.company} size={40} />
                      <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-3">
                        <span className="text-[17px]">{e.company.replace(" Enterprise Travel Backpack", "")}</span>
                        <span className="text-sm text-muted">{e.role}</span>
                      </div>
                      <span className="mono text-sm text-muted">{m.year}</span>
                    </Link>
                  </HoverPreview>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
