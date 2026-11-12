export const metadata = { title: "How I build — Akshay Bhatnagar" };

const steps = [
  { n: "01", t: "Design", d: "Research, flows and UI in Figma, built on a real design system." },
  { n: "02", t: "Connect", d: "The Figma MCP gives Claude Code direct access to my components, tokens and layouts." },
  { n: "03", t: "Build", d: "Claude Code and Cursor turn those designs into working, code-ready prototypes." },
  { n: "04", t: "Ship and test", d: "GitHub and Vercel give a live preview to test with real users and engineers." },
];

export default function AI() {
  return (
    <div className="mx-auto w-full max-w-[1120px] px-5 sm:px-8">
      <p className="label mt-8">How I build</p>
      <h1 className="mt-3 font-serif text-[clamp(2.25rem,6vw,4.5rem)] leading-[1.05] tracking-tight max-w-[20ch]">
        Designs that don&rsquo;t stay in Figma.
      </h1>
      <p className="mt-6 max-w-[60ch] text-lg text-muted leading-relaxed">
        I use AI to move from idea to working prototype quickly. At Lucid, our team creates AI workflows and uses the Figma MCP to bring our ideas and designs to life. Outside work I build automated systems and projects with Claude Code.
      </p>

      <ol className="mt-12 grid gap-px overflow-hidden rounded-[20px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="bg-surface p-6">
            <span className="label">{s.n}</span>
            <h2 className="mt-3 font-serif text-2xl">{s.t}</h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">{s.d}</p>
          </li>
        ))}
      </ol>

      <section className="mt-12" aria-labelledby="stack">
        <h2 id="stack" className="label">My stack</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {["Figma", "Figma MCP", "Claude Code", "Cursor", "GitHub", "Vercel", "ProtoPie"].map((t) => (
            <li key={t} className="rounded-full border border-line bg-surface px-4 py-2 text-sm">{t}</li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-[20px] border border-line bg-surface p-6 max-w-[760px]">
        <h2 className="label">This portfolio</h2>
        <p className="mt-2 leading-relaxed">
          This site was designed with a team of AI design skills, then built in code with Claude Code and deployed on Vercel.
        </p>
      </section>
    </div>
  );
}
