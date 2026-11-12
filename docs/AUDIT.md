# Portfolio Audit: akshayb03.framer.website
Source: Framer project "Akshay Portfolio" (chwOG41XV7PbfCCh78TC), audited 2026-11-11.

## Inventory
- **16 pages:** Home, About, Contact, Work (/project-Home), and 12 case studies.
- **Case studies:** Lucid Motors, BMW iDrive, Aegis (Red Dot), Car Servicing (Park+), AirGlide, Realsense XR, 360 Delivery, EZ Brush, Festive Theme UI (Park+), Park+ Homepage, Backpack/BVAM, Travel Website.
- **Experience:** Lucid Motors, Product Designer II (Jun 2025–present). BMW Group, Interaction Designer (Jan–Mar 2024). AirGlide, UI/UX (Mar–May 2024). Park+, Product Designer (Feb 2022–Dec 2023).
- **Awards:** Seam Social x SCAD Pro, Best Mini App (2024). SCAD Intramural, 2x Badminton Mixed Doubles Champion. Aegis is labelled a "Red Dot Award Winner".
- **Assets:** about 180 images, videos and GIFs on framerusercontent.com. There is also a YouTube walkthrough for Lucid and a Lucid UX 3.6 article link.
- **Current system:** dark (#121212 and #1C1C1C), DM Sans throughout, and 60+ colour tokens, many of them duplicates. Components are duplicated too (Footer Copy, Navigation Copy, Final Button 2, and so on).

## Critical: content errors that hurt credibility
1. **Lucid and Travel pages show Aegis stats:** "35% of crypto wallet users", "95% increase in confidence" and "8000+ crypto assets".
2. **The BMW page contains template leftovers:** "35% improved onboarding / 25% retention / 84% time on website", a **Shopify CEO Tobias Lütke quote**, and a "StreamLine mobile banking app" conclusion.
3. **The Aegis page contains BMW research:** the dealership shadowing, "14 BMW owners", AAM guidelines, and the slider and temperature iterations. Its "Jump to solution" button links to /bmw-case-study. It is also tagged "Automotive".
4. **The Car Servicing page has a BMW paragraph:** "aligned with BMW's high standards".
5. **Aegis impact numbers** (35%, 95%, 8000+) read as made up for a 4-day concept, which is a risk with recruiters.
6. **The home page links to the template author's Contra profile:** contra.com/babarogic.
7. **"Designed for Designers to showcase their work"** is template copy still on the home page.

## Inconsistencies
- Years of experience appear as "2+", "4+" and "5+" in different places.
- The Lucid timeline says Jun 2025 on About but Jun 2026 on the case study.
- Typos: "BMW Goup", "Project Mangement", "Award WinnerThe".
- Framer page names don't match their pages (for example, /aegis is named "Car Servicing"), which can leak into SEO titles.
- BMW appears twice in one home grid breakpoint.

## UX and design
- **No positioning.** The hero says only "name + years + Solving Problems". The strongest story, automotive HMI (Lucid, BMW, Park+ car apps, AirGlide carts), is not stated.
- **Flat project list.** All 9–12 projects carry equal weight in a 2-column grid of identical cards. There is no curation into flagship and archive.
- **Case studies are uneven.** BMW is about 27,600px long. EZ Brush and Park+ Homepage are one paragraph and two images each.
- **Template feel.** It is a generic dark Framer look with smooth scroll, a typewriter effect and pills, with no signature element.
- **Mobile** is one very long stack of cards. The "Meet Akshay" pills wrap awkwardly.
- **Contact** shows a full street address, which is a privacy issue. There's no LinkedIn or resume link on Contact, and the resume sits only on About.
- **Accessibility:** grey #999 body text on #121212 is borderline, and there are many image-only cards.

## Keep
- Real, strong work: Lucid (NDA, but with video), BMW (research → iterations → measured impact: 1.33s, 14s, 12/14), Aegis, and the Park+ shipped work.
- Good imagery: device mockups, in-car photos and process photos.
- The About structure: specialisation, experience, awards, skills and tools.
