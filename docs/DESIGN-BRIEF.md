# Design Brief v1 — Akshay Bhatnagar Portfolio
Team input: product-strategist (positioning), design-lead (system), copywriter (voice), accessibility-expert (constraints), web-engineer (stack).

## 0. Skim-first principle (user decision, 2026-11-11)
A hiring manager must know in 10 seconds: what Akshay is best at, where he has worked, and what he achieved, without opening a case study. Case studies are optional depth.
- **Home page = the whole story on one screen-and-a-half.** No scrolling through long grids.
- **Each project card is a mini case study:** image + Company · Year + one-line problem + one headline result + 2–3 tags (Role, Platform). A manager can read all 5 cards in 30 seconds.
- **"Best at" strip** under the hero: 3 short strengths with proof (e.g. "In-vehicle UX: Lucid", "Mobile super-app: Park+", "Research-led: BMW, 14 users").
- **Case study = 2 layers:** a one-screen summary at the top (Problem, Role, Solution, Result), then optional full process below.
- Shorter copy everywhere. Max 2 lines per card, max ~25 words per section on Home.

## 1. Goal and audience
Get interviews for **product design roles on mobile apps and in-car/mobility products in Dubai/UAE**.
Readers: recruiters (spend 60 seconds), design managers (look for process and judgment), and founders (look for someone who ships).

## 2. Positioning
**Hero:** Akshay Bhatnagar
**Line:** "Product designer for mobile and mobility. I design the interface, then build it with AI."
**Credibility line:** "Currently at Lucid Motors. Previously BMW (research project), Park+, AirGlide. 4+ years."
**Three pillars:**
1. Shipped mobile and in-vehicle UX at scale (Lucid, Park+).
2. Research-led decisions (BMW: tests, iterations, task times).
3. AI-native workflow: design in Figma, prototype with Claude Code and Cursor, ship to GitHub and Vercel.

## 3. Sitemap
- `/` Work (hero, 5 flagship cards, "More work" archive, short AI strip, footer with contact and local clock)
- `/work/[slug]` Case studies
- `/ai` "How I build" (workflow, tools, prototypes)
- `/about` (story, experience, awards, skills, resume)
- Contact is in the footer and on About (no street address; email and LinkedIn only)

## 4. Flagship order
1. **Lucid Motors** (2025–present): in-vehicle apps (Dialer, Settings, Navigation, Premium Subscriptions). NDA-safe: public Lucid UX video and article only, with process and outcomes in words.
2. **Park+ super app** (2022–23): car servicing (hero study), homepage redesign, festive themes. Shipped metrics: +20% engagement, +15% retention.
3. **Aegis** (2025): Red Dot-winning wearable crypto wallet and companion app. 4-day sprint.
4. **BMW iDrive** (2024): Focus Mode, climate, widgets. Real test results: 1.33s, 14s, 12/14 users.
5. **BVAM e-commerce** (2021–22): backpack catalogue redesign.
Archive (card grid, no deep page unless there is content): AirGlide, Realsense XR, 360 Delivery, EZ Brush, Travel Website.

## 5. Visual direction
- **Light, editorial.** Off-white #F6F5F2, near-black #111, one accent (Lucid-style cool blue #1C8AFF, already in your tokens).
- **Type:** serif display for the name and headlines (Instrument Serif or Fraunces), clean sans (Inter or DM Sans) for body, mono for small labels (JetBrains Mono, already yours).
- **Cards:** 2-column, rounded 20px, soft image-led, "Company · Year" chip (Liu).
- **Index and caption style:** small uppercase mono lists and one-word captions (Gillard, Quach).
- **Motion:** minimal. Fades and hover-scale on cards only. Honour prefers-reduced-motion.
- **No** scroll-driven effects, no smooth-scroll hijack, no typewriter.

## 6. Copy rules (copywriter)
- Lead with the company, then the outcome, in one sentence. No "Passionate about merging creativity with functionality".
- Every case study opens with: Role · Team · Timeline · Platform · Outcome.
- Metrics carry a method label (see below). Nothing is shown without a label.
- Fix typos ("BMW Group", "Project Management").

## 7. Metrics policy
| Number | Display as |
|---|---|
| BMW 1.33s vs <2s, 14s vs <38s, 12/14 | "Usability test, n=14" |
| Park+ +20% engagement, +15% retention, +10% satisfaction | "Post-launch, product analytics" (user to confirm) |
| Aegis 35% (NA share of crypto users) | "Market research" |
| Aegis 95% confidence, 8000+ assets | Show only if the source is stated; otherwise remove |
| Shopify quote, StreamLine, 84% time on site | Removed (template content) |

## 8. AI section ("How I build")
- Stack: Figma (+ Figma MCP), Claude Code, Cursor, GitHub, Vercel.
- Workflow story: design system in Figma → Figma MCP to code-ready components → Claude Code builds and iterates → Vercel preview → test.
- Show 1–3 real artifacts: this portfolio's own repo, plus any prototype you pick.
- **NDA:** Lucid designs prototyped with MCP are not shown. Describe the workflow with non-confidential examples (your own Aegis, BMW or Park+ designs).

## 9. Technical
Next.js (App Router) + TypeScript + Tailwind, static export on Vercel. Content in MDX/JSON. Images stay on the framerusercontent URLs at first, then are mirrored locally to avoid hotlink risk. Accessibility: WCAG AA contrast (at least 4.5:1 body), alt text on every image, focus states, skip link, semantic landmarks. Lighthouse 90+ on mobile.

## 10. Open questions
1. Name and wording of the Aegis "Red Dot" claim (keep, with year and category?).
2. Park+ metrics source.
3. Which AI prototype to feature.
4. Preferred contact: email and LinkedIn only?
