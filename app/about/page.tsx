import { ParallaxImage, Reveal } from "@/components/Motion";
import { links } from "@/data/projects";

export const metadata = { title: "About — Akshay Bhatnagar" };

const jobs = [
  { co: "Lucid Motors", when: "2025 — Now", role: "Product Designer II", body: "In-car apps for Air, Gravity and Midsize. We create AI workflows and use the Figma MCP to bring designs to life." },
  { co: "Park+", when: "2022 — 2023", role: "Product Designer", body: "Two years on a car-owner super app. +20% engagement, +15% retention." },
];
const awards = [
  { t: "Red Dot Award", d: "Aegis, wearable crypto wallet" },
  { t: "Seam Social × SCAD Pro", d: "Best Mini App Design & Concept, 2024" },
  { t: "SCAD Intramural Sports", d: "2× Badminton Mixed Doubles Champion" },
];
const skills = ["Product design", "Interaction design", "Design systems", "UX research", "Usability testing", "Prototyping", "Motion design", "AI workflows"];
const tools = ["Figma", "Figma MCP", "Claude Code", "Cursor", "Framer", "ProtoPie", "Spline", "Rhino", "KeyShot", "Adobe Suite", "Webflow", "Notion", "Miro"];

export default function About() {
  return (
    <div className="px-5 sm:px-8 pt-32 sm:pt-40">
      <div className="grid gap-10 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="label text-muted">About</p>
          <h1 className="display mt-4 text-[clamp(3rem,9vw,9rem)]">Hi, I&rsquo;m <em className="text-accent">Akshay.</em></h1>
          <p className="mt-8 max-w-[46ch] text-lg text-muted leading-relaxed">
            A product designer with 4+ years across mobile apps and in-car interfaces. I started in industrial design, studied at SCAD, and now design at Lucid Motors.
          </p>
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
            <a className="label border-b border-current pb-1 hover:text-accent" href={links.resume} target="_blank" rel="noopener noreferrer">Resume ↗</a>
            <a className="label border-b border-current pb-1 hover:text-accent" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
          </div>
        </div>
        <div className="md:col-span-5">
          <ParallaxImage src="/akshay.jpg" alt="Akshay Bhatnagar working at his desk" eager className="aspect-[4/5] rounded-2xl bg-surface" />
        </div>
      </div>

      <section aria-labelledby="exp" className="mt-28">
        <h2 id="exp" className="label border-t border-line pt-4">Experience</h2>
        <ul>
          {jobs.map((j) => (
            <Reveal key={j.co}>
              <li className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:items-baseline">
                <span className="label text-muted md:col-span-2">{j.when}</span>
                <h3 className="display text-[clamp(2.25rem,6vw,5rem)] md:col-span-5">{j.co}</h3>
                <div className="md:col-span-4 md:col-start-9">
                  <p className="label">{j.role}</p>
                  <p className="mt-2 text-muted">{j.body}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="aw" className="mt-24">
        <h2 id="aw" className="label border-t border-line pt-4">Recognition</h2>
        <ul>
          {awards.map((a) => (
            <li key={a.t} className="grid gap-2 border-b border-line py-6 md:grid-cols-12 md:items-baseline">
              <h3 className="display text-3xl md:col-span-7">{a.t}</h3>
              <p className="text-muted md:col-span-4 md:col-start-9">{a.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="sk" className="mt-24 grid gap-12 md:grid-cols-2">
        <div>
          <h2 id="sk" className="label border-t border-line pt-4">Skills</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {skills.map((s) => <li key={s} className="label rounded-full border border-line px-4 py-2.5">{s}</li>)}
          </ul>
        </div>
        <div>
          <h2 className="label border-t border-line pt-4">Tools</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {tools.map((s) => <li key={s} className="label rounded-full border border-line px-4 py-2.5">{s}</li>)}
          </ul>
        </div>
      </section>
    </div>
  );
}
