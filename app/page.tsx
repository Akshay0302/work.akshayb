import Link from "next/link";
import { flagships, others } from "@/data/projects";
import Hero from "@/components/Hero";
import { ParallaxImage, Reveal } from "@/components/Motion";

const layout = [
  { col: "md:col-span-12", ratio: "aspect-[4/3] md:aspect-[21/9]" },
  { col: "md:col-span-7", ratio: "aspect-[4/3]" },
  { col: "md:col-span-5 md:mt-48", ratio: "aspect-[4/5]" },
  { col: "md:col-span-8 md:col-start-5", ratio: "aspect-[4/3] md:aspect-[16/9]" },
  { col: "md:col-span-6", ratio: "aspect-[4/3]" },
];

const floats = [
  { src: flagships[2].cover, alt: "Aegis wearable crypto wallet", cls: "left-[4%] top-[12%] w-[34vw] sm:w-[19vw] aspect-square", speed: 260, depth: 46, rotate: -5 },
  { src: flagships[1].cover, alt: "Park+ app", cls: "right-[5%] top-[9%] w-[30vw] sm:w-[15vw] aspect-[3/4]", speed: 420, depth: -70, rotate: 4 },
  { src: flagships[3].cover, alt: "BMW iDrive redesign", cls: "left-[36%] top-[50%] w-[40vw] sm:w-[24vw] aspect-[4/3]", speed: 180, depth: 28, rotate: 2 },
  { src: others[1].cover, alt: "Realsense XR", cls: "right-[7%] top-[58%] w-[32vw] sm:w-[17vw] aspect-square hidden sm:block", speed: 520, depth: -40, rotate: -3 },
  { src: others[0].cover, alt: "AirGlide", cls: "left-[9%] top-[64%] w-[26vw] sm:w-[13vw] aspect-square hidden sm:block", speed: 340, depth: 60, rotate: 6 },
];

const words = ["In-car interfaces", "Mobile apps", "Research", "Design systems", "AI-built prototypes", "Hardware + software"];

export default function Home() {
  return (
    <>
      <Hero floats={floats} />

      <section className="px-5 sm:px-8 py-24 sm:py-40">
        <Reveal>
          <p className="display max-w-[18ch] text-[clamp(2.25rem,6.2vw,6rem)] leading-[1.02]">
            I design what drivers touch, and apps people open <em className="text-accent">every day.</em>
          </p>
        </Reveal>
      </section>

      <section id="work" aria-labelledby="work-h" className="px-5 sm:px-8 scroll-mt-24">
        <div className="flex items-baseline justify-between border-t border-line pt-4">
          <h2 id="work-h" className="label">Selected work</h2>
          <span className="label text-muted">({String(flagships.length).padStart(2, "0")})</span>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-20 md:grid-cols-12 md:gap-y-32">
          {flagships.map((p, i) => (
            <Reveal key={p.slug} className={layout[i % layout.length].col}>
              <Link href={`/work/${p.slug}`} className="group block">
                <ParallaxImage
                  src={p.cover}
                  pos={p.pos}
                  alt={`${p.company}: ${p.hook}`}
                  eager={i === 0}
                  className={`${layout[i % layout.length].ratio} rounded-2xl bg-surface transition-[border-radius] duration-700 group-hover:rounded-[2.5rem]`}
                />
                <div className="mt-5 flex items-start justify-between gap-6">
                  <div>
                    <p className="label text-muted">{String(i + 1).padStart(2, "0")} — {p.kind}</p>
                    <h3 className="display mt-2 text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1] group-hover:italic">{p.hook}</h3>
                  </div>
                  <span className="label mt-1 shrink-0 text-muted">{p.year}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mt-32 overflow-hidden border-y border-line py-6" aria-hidden>
        <div className="marquee">
          {[...words, ...words].map((w, i) => (
            <span key={i} className="display px-8 text-[clamp(2rem,5vw,4.5rem)] whitespace-nowrap">
              {w} <span className="text-accent">✳</span>
            </span>
          ))}
        </div>
      </div>

      <section aria-labelledby="more-h" className="mt-24">
        <div className="mx-5 sm:mx-8 flex items-baseline justify-between border-t border-line pt-4">
          <h2 id="more-h" className="label">More work</h2>
          <span className="label text-muted">Drag →</span>
        </div>
        <ul className="strip mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:px-8 pb-2">
          {others.map((p) => (
            <li key={p.slug} className="w-[72vw] shrink-0 snap-start sm:w-[30vw]">
              <Link href={`/work/${p.slug}`} className="group block">
                <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-surface">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.cover} alt={p.company} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="label mt-3">{p.company}</p>
                <p className="mt-1 text-sm text-muted">{p.hook}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="about-h" className="mt-32 grid gap-10 px-5 sm:px-8 md:grid-cols-12 md:items-end">
        <Reveal className="md:col-span-5">
          <ParallaxImage src="/akshay.jpg" alt="Akshay Bhatnagar working at his desk" className="aspect-[4/5] rounded-2xl bg-surface" />
        </Reveal>
        <Reveal className="md:col-span-6 md:col-start-7" delay={0.1}>
          <h2 id="about-h" className="label text-muted">About</h2>
          <p className="display mt-4 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
            I design it. <em>Then I build it.</em>
          </p>
          <p className="mt-6 max-w-[44ch] text-muted leading-relaxed">
            Four years of product design, from a car-owner super app to the screens inside a Lucid. Now turning Figma files into working prototypes with AI.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/about" className="label border-b border-current pb-1 hover:text-accent">More about me</Link>
            <Link href="/ai" className="label border-b border-current pb-1 hover:text-accent">How I build with AI</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
