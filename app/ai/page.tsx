import { Reveal } from "@/components/Motion";

export const metadata = { title: "How I build — Akshay Bhatnagar" };

const steps = [
  { n: "01", t: "Design", d: "Flows and UI in Figma, on a real design system." },
  { n: "02", t: "Connect", d: "Figma MCP hands my components and tokens to Claude Code." },
  { n: "03", t: "Build", d: "Claude Code and Cursor turn designs into working prototypes." },
  { n: "04", t: "Ship", d: "GitHub and Vercel put a live link in people's hands." },
];

export default function AI() {
  return (
    <div className="px-5 sm:px-8 pt-32 sm:pt-40">
      <p className="label text-muted">How I build</p>
      <h1 className="display mt-4 max-w-[13ch] text-[clamp(3rem,10vw,10rem)]">Designs that don&rsquo;t stay <em className="text-accent">in Figma.</em></h1>
      <p className="mt-8 max-w-[52ch] text-lg text-muted leading-relaxed">
        At Lucid, our team creates AI workflows and uses the Figma MCP to bring ideas and designs to life. On my own time I build systems and automations with Claude Code.
      </p>

      <ol className="mt-20 border-t border-line">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.05}>
            <li className="grid grid-cols-[3rem_1fr] items-baseline gap-4 border-b border-line py-8 md:grid-cols-12">
              <span className="label text-muted md:col-span-2">{s.n}</span>
              <h2 className="display text-[clamp(2.25rem,6vw,5rem)] md:col-span-5">{s.t}</h2>
              <p className="col-start-2 text-muted md:col-span-4 md:col-start-9">{s.d}</p>
            </li>
          </Reveal>
        ))}
      </ol>

      <ul className="mt-16 flex flex-wrap gap-2">
        {["Figma", "Figma MCP", "Claude Code", "Cursor", "GitHub", "Vercel", "ProtoPie"].map((t) => (
          <li key={t} className="label rounded-full border border-line px-4 py-2.5">{t}</li>
        ))}
      </ul>

      <p className="display mt-24 max-w-[20ch] text-[clamp(2rem,5vw,4.5rem)] leading-[1.02]">
        This site is the proof. Designed, then built with Claude Code and shipped on Vercel.
      </p>
    </div>
  );
}
