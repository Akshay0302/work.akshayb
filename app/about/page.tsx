import { profile, experience, awards, education, skills, tools } from "@/data/profile";
import Image from "next/image";

export const metadata = { title: "About — Akshay Bhatnagar" };

const specialisms = [
  { t: "Mobile product design", d: "Mobile UX/UI, flows and interaction design for apps people use every day, from a car-owner super app to in-car companions." },
  { t: "Design systems", d: "Reusable components and developer-ready specs. At Lucid this improved design-to-development efficiency by 20%." },
  { t: "AI-assisted prototyping", d: "Figma, Claude and Model Context Protocol in early exploration, rapid prototyping and cross-functional collaboration." },
  { t: "Research and testing", d: "Interviews, usability tests and design sprints that turn user insight into decisions, such as the 14-owner BMW iDrive study." },
];

const team = [
  ["Design lead", "Layout, type, themes and the Light / Warm / Dark system."],
  ["Copywriter", "Recruiter-first hero and outcome-led case study copy."],
  ["Web engineer", "Next.js build, static export, deploy on Vercel."],
  ["Accessibility expert", "Contrast, focus states, semantic structure, reduced motion."],
];

export default function About() {
  return (
    <div className="wrap pt-14 sm:pt-20">
      <p className="label text-muted">About</p>
      <h1 className="display mt-5 max-w-[34ch] text-[clamp(1.75rem,3.2vw,2.5rem)]">
        A product designer for mobile, systems and AI-assisted workflows.
      </h1>

      <div className="mt-10">
        <div className="space-y-5 text-lg leading-relaxed md:columns-2 md:gap-14 md:space-y-0 [&>p]:mb-5 [&>p]:break-inside-avoid">
          <p>
            I&rsquo;m a Product Designer with 4+ years of experience across mobile applications, responsive web and connected digital products. I translate complex requirements into consistent, usable experiences.
          </p>
          <p>
            At Lucid Motors I own UX/UI for mobile and in-vehicle features, work with product managers and engineers, and bring AI into how our team explores and prototypes. I hold a Master&rsquo;s from SCAD (GPA 4.0) and a B.Des in Product Design.
          </p>
          <p className="text-muted">
            {profile.based}. {profile.relocation}.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        {[
          { src: "/bmw-workshop.jpg", alt: "Team workshop with sticky notes and whiteboards for the BMW iDrive project", cap: "Workshops with my BMW iDrive team.", pos: "50% 50%", wide: true },
          { src: "/akshay-laptop.jpg", alt: "Akshay at his desk, designing in Figma", cap: "Designing and prototyping at my desk.", pos: "30% 50%" },
          { src: "/akshay-presenting.jpg", alt: "Akshay presenting a project to his team", cap: "Walking a team through a project.", pos: "60% 40%" },
        ].map((f) => (
          <figure key={f.src} className={`relative overflow-hidden rounded-2xl bg-surface ${f.wide ? "aspect-[16/9] sm:col-span-2" : "aspect-[3/2]"}`}>
            <Image src={f.src} alt={f.alt} fill priority={f.wide} sizes={f.wide ? "(min-width: 1500px) 1250px, 100vw" : "(min-width: 1500px) 620px, (min-width: 640px) 50vw, 100vw"} className="object-cover" style={{ objectPosition: f.pos }} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-4 pb-3 pt-10 text-sm text-white">{f.cap}</figcaption>
          </figure>
        ))}
      </div>

      <section aria-labelledby="spec" className="mt-20 border-t border-line pt-10">
        <h2 id="spec" className="label text-muted">What I&rsquo;m best at</h2>
        <ul className="mt-6 grid gap-x-8 gap-y-8 md:grid-cols-2">
          {specialisms.map((s) => (
            <li key={s.t}>
              <h3 className="text-xl font-medium">{s.t}</h3>
              <p className="mt-2 max-w-[52ch] text-muted">{s.d}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="exp" className="mt-20 border-t border-line pt-10">
        <h2 id="exp" className="label text-muted">Experience</h2>
        <ol className="mt-6">
          {experience.map((e) => (
            <li key={e.company} className="grid gap-x-6 gap-y-1 border-b border-line py-6 md:grid-cols-[1fr_2fr_auto]">
              <div>
                <p className="font-medium">{e.company}</p>
                <p className="text-sm text-muted">{e.role} · {e.place}</p>
              </div>
              <p className="max-w-[60ch] text-sm leading-relaxed text-muted">{e.line}</p>
              <p className="label text-muted md:text-right">{e.period}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="awards" className="mt-20 grid gap-12 border-t border-line pt-10 md:grid-cols-2">
        <div>
          <h2 id="awards" className="label text-muted">Awards and community</h2>
          <ul className="mt-6 space-y-3">
            {awards.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="label text-muted">Education</h2>
          <ul className="mt-6 space-y-5">
            {education.map((e) => (
              <li key={e.school}>
                <p className="font-medium">{e.school}</p>
                <p className="text-sm text-muted">{e.degree}</p>
                <p className="label mt-1 text-muted">{e.period} · {e.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="skills" className="mt-20 border-t border-line pt-10">
        <h2 id="skills" className="label text-muted">Skills</h2>
        <div className="mt-6 grid gap-8 md:grid-cols-3">
          {skills.map((g) => (
            <div key={g.group}>
              <h3 className="font-medium">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((i) => (
                  <li key={i} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <h3 className="mt-10 font-medium">Tools</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {tools.map((t) => (
            <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{t}</li>
          ))}
        </ul>
      </section>

      <section id="built" aria-labelledby="built-h" className="mt-20 scroll-mt-8 border-t border-line pt-10">
        <h2 id="built-h" className="label text-muted">How this portfolio was built</h2>
        <p className="mt-5 max-w-[58ch] text-lg leading-relaxed">
          This site is itself an AI project. I briefed Claude Code, studied a reference portfolio, and used a team of specialist agents to turn my resume and past case studies into a Dubai-ready portfolio.
        </p>
        <ul className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-2">
          {team.map(([role, job]) => (
            <li key={role} className="border-t border-line pt-4">
              <p className="font-medium">{role}</p>
              <p className="mt-1 text-muted">{job}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-10 flex flex-wrap gap-2">
          {["Claude Code", "Next.js", "TypeScript", "Tailwind", "Vercel", "GitHub"].map((t) => (
            <li key={t} className="label rounded-full border border-line px-4 py-2 text-muted">{t}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
