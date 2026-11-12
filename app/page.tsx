import Link from "next/link";
import { flagships, others } from "@/data/projects";
import Hero from "@/components/Hero";
import { HorizontalScroll, DriftImage } from "@/components/Horizontal";

const floats = [
  { src: flagships[2].cover, alt: "Aegis wearable crypto wallet", cls: "left-[4%] top-[12%] w-[34vw] sm:w-[19vw] aspect-square", speed: 260, depth: 46, rotate: -5 },
  { src: flagships[1].cover, alt: "Park+ app", cls: "right-[5%] top-[9%] w-[30vw] sm:w-[15vw] aspect-[3/4]", speed: 420, depth: -70, rotate: 4 },
  { src: flagships[3].cover, alt: "BMW iDrive redesign", cls: "left-[36%] top-[50%] w-[40vw] sm:w-[24vw] aspect-[4/3]", speed: 180, depth: 28, rotate: 2 },
  { src: others[1].cover, alt: "Realsense XR", cls: "right-[7%] top-[58%] w-[32vw] sm:w-[17vw] aspect-square hidden sm:block", speed: 520, depth: -40, rotate: -3 },
  { src: others[0].cover, alt: "AirGlide", cls: "left-[9%] top-[64%] w-[26vw] sm:w-[13vw] aspect-square hidden sm:block", speed: 340, depth: 60, rotate: 6 },
];

// height / shape / vertical placement of each flagship in the strip
const shapes = [
  { box: "md:h-[66vh] md:w-[78vh]", place: "md:self-center" },
  { box: "md:h-[58vh] md:w-[44vh]", place: "md:self-start md:mt-[14vh]" },
  { box: "md:h-[62vh] md:w-[62vh]", place: "md:self-end md:mb-[12vh]" },
  { box: "md:h-[60vh] md:w-[92vh]", place: "md:self-center" },
  { box: "md:h-[52vh] md:w-[60vh]", place: "md:self-start md:mt-[16vh]" },
];

export default function Home() {
  return (
    <HorizontalScroll>
      <div data-track="1" className="contents">
        <Hero floats={floats} />

        <section className="flex shrink-0 items-center px-5 py-24 sm:px-8 md:w-[62vw] md:py-0 md:pl-[6vw]">
          <p className="display max-w-[16ch] text-[clamp(2.25rem,6.2vw,6rem)] leading-[1.02]">
            I design what drivers touch, and apps people open <em className="text-accent">every day.</em>
          </p>
        </section>

        <section id="work" aria-labelledby="work-h" className="flex shrink-0 flex-col gap-16 px-5 sm:px-8 md:flex-row md:items-stretch md:gap-[7vw] md:px-[4vw]">
          <div className="flex items-baseline justify-between border-t border-line pt-4 md:w-[9vw] md:flex-col md:justify-center md:border-t-0 md:pt-0">
            <h2 id="work-h" className="label">Selected work</h2>
            <span className="label text-muted md:mt-2">({String(flagships.length).padStart(2, "0")})</span>
          </div>
          {flagships.map((p, i) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className={`group block shrink-0 ${shapes[i % shapes.length].place}`}>
              <DriftImage
                src={p.cover}
                pos={p.pos}
                alt={`${p.company}: ${p.hook}`}
                eager={i === 0}
                className={`aspect-[4/3] rounded-2xl bg-surface transition-[border-radius] duration-700 group-hover:rounded-[2.5rem] md:aspect-auto ${shapes[i % shapes.length].box}`}
              />
              <div className="mt-4 flex items-start justify-between gap-6">
                <div>
                  <p className="label text-muted">{String(i + 1).padStart(2, "0")} — {p.kind}</p>
                  <h3 className="display mt-2 max-w-[16ch] text-[clamp(1.9rem,2.6vw,2.9rem)] leading-[1] group-hover:italic">{p.hook}</h3>
                </div>
                <span className="label mt-1 shrink-0 text-muted">{p.year}</span>
              </div>
            </Link>
          ))}
        </section>

        <section aria-labelledby="more-h" className="mt-24 flex shrink-0 flex-col gap-8 px-5 sm:px-8 md:mt-0 md:flex-row md:items-center md:gap-[2.5vw] md:px-[5vw]">
          <div className="border-t border-line pt-4 md:w-[9vw] md:border-t-0 md:pt-0">
            <h2 id="more-h" className="label">More work</h2>
          </div>
          {others.map((p, i) => (
            <Link key={p.slug} href={`/work/${p.slug}`} className={`group block shrink-0 ${i % 2 ? "md:mt-[14vh]" : "md:-mt-[10vh]"}`}>
              <DriftImage src={p.cover} alt={p.company} strength={40} className="aspect-[4/3] rounded-2xl bg-surface md:aspect-auto md:h-[38vh] md:w-[32vh]" />
              <p className="label mt-3">{p.company}</p>
              <p className="mt-1 max-w-[26ch] text-sm text-muted">{p.hook}</p>
            </Link>
          ))}
        </section>

        <section aria-labelledby="about-h" className="mt-24 flex shrink-0 flex-col gap-10 px-5 sm:px-8 md:mt-0 md:flex-row md:items-center md:gap-[5vw] md:px-[6vw]">
          <DriftImage src="/akshay.jpg" alt="Akshay Bhatnagar working at his desk" className="aspect-[4/5] rounded-2xl bg-surface md:aspect-auto md:h-[70vh] md:w-[56vh]" />
          <div className="md:w-[40vw]">
            <h2 id="about-h" className="label text-muted">About</h2>
            <p className="display mt-4 text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.98]">
              I design it. <em>Then I build it.</em>
            </p>
            <p className="mt-6 max-w-[44ch] leading-relaxed text-muted">
              Four years of product design, from a car-owner super app to the screens inside a Lucid. Now turning Figma files into working prototypes with AI.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link href="/about" className="label border-b border-current pb-1 hover:text-accent">More about me</Link>
              <Link href="/ai" className="label border-b border-current pb-1 hover:text-accent">How I build with AI</Link>
            </div>
          </div>
        </section>
      </div>
    </HorizontalScroll>
  );
}
