export const metadata = { title: "About — Akshay Bhatnagar" };

const jobs = [
  { co: "Lucid Motors", when: "June 2025 – Present", role: "Product Designer II", body: "Design HMI and mobile experiences across Midsize, Air and Gravity, owning multiple in-vehicle apps. Test in real vehicles and improve design-to-dev efficiency by 20%. Our team creates AI workflows and uses the Figma MCP to bring ideas and designs to life as working prototypes." },
  { co: "AirGlide", when: "Mar – May 2024", role: "UI/UX Designer", body: "Designed an interactive airport cart UI for seamless navigation and engagement." },
  { co: "BMW Group (concept project)", when: "Jan – Mar 2024", role: "Interaction Designer", body: "Designed a climate control interface driven by research insights." },
  { co: "Park+", when: "Feb 2022 – Dec 2023", role: "Product Designer (UX/UI)", body: "Led end-to-end product design for two years: +20% engagement, +10% satisfaction, +15% retention through research, wireframing, usability testing and iteration." },
];

const skills = ["UX design", "UI design", "Product design", "Design systems", "Interaction design", "Prototyping", "UX research", "Usability testing", "Motion design", "AI workflows", "Figma MCP", "Claude Code"];

export default function About() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
      <p className="label mt-8">About</p>
      <h1 className="mt-3 font-serif text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.05] tracking-tight max-w-[20ch]">
        I design impactful, user-centred products and build them with AI.
      </h1>
      <p className="mt-6 max-w-[62ch] text-lg text-muted leading-relaxed">
        I&rsquo;m a product designer with 4+ years across mobile apps and in-vehicle interfaces. I work from research to shipped UI, and I use AI workflows and the Figma MCP to turn designs into code-ready prototypes. At Lucid, our team does the same to bring ideas and designs to real life.
      </p>

      <section className="mt-14 border-t border-line pt-10" aria-labelledby="exp">
        <h2 id="exp" className="label">Experience</h2>
        <ul className="mt-6 grid gap-8">
          {jobs.map((j) => (
            <li key={j.co} className="grid gap-2 sm:grid-cols-[220px_1fr]">
              <div>
                <p className="font-medium">{j.co}</p>
                <p className="text-sm text-muted">{j.when}</p>
              </div>
              <div>
                <p className="font-serif text-2xl">{j.role}</p>
                <p className="mt-1 text-muted leading-relaxed max-w-[62ch]">{j.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14 border-t border-line pt-10" aria-labelledby="awards">
        <h2 id="awards" className="label">Awards</h2>
        <ul className="mt-6 grid gap-6">
          <li className="grid gap-2 sm:grid-cols-[220px_1fr]">
            <div><p className="font-medium">Red Dot Award</p><p className="text-sm text-muted">Aegis</p></div>
            <p className="text-muted">Winner for the wearable crypto wallet concept.</p>
          </li>
          <li className="grid gap-2 sm:grid-cols-[220px_1fr]">
            <div><p className="font-medium">Seam Social x SCAD Pro</p><p className="text-sm text-muted">2024</p></div>
            <p className="text-muted">Best Mini App Design &amp; Concept, for a meme-focused mini app that later grew into a full app.</p>
          </li>
        </ul>
      </section>

      <section className="mt-14 border-t border-line pt-10" aria-labelledby="skills">
        <h2 id="skills" className="label">Skills &amp; tools</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {skills.map((s) => <li key={s} className="rounded-full border border-line bg-surface px-4 py-2 text-sm">{s}</li>)}
        </ul>
        <p className="mt-5 text-sm text-muted">Figma, Framer, Notion, Webflow, Spline, Adobe Suite, Rhino, KeyShot, Slack, Miro, Cursor, GitHub, Vercel.</p>
      </section>
    </div>
  );
}
