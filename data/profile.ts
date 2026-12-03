// Single source of truth for personal content. Source: resume (Dubai version).

export const profile = {
  name: "Akshay Bhatnagar",
  title: "Product Designer",
  headline: "I design mobile products and the AI workflows that help teams ship faster.",
  sub: "Product Designer II at Lucid Motors. 4+ years across mobile apps, design systems and AI-assisted prototyping.",
  relocation: "Open to relocate to Dubai, UAE",
  based: "California, USA",
  email: "design.akshayb@gmail.com",
  linkedin: "https://www.linkedin.com/in/akshay-bhatnagar03/",
  resume: "/Akshay_Bhatnagar_Resume.pdf", // served from /public, opens in a new tab
  github: "",
};

// Credibility line under the hero (wordmarks, since logos are not licensed assets).
export const credibility = ["Lucid Motors", "Park+", "SCAD", "Red Dot Design Concept Award 2025"];

// Results at a glance. Every number carries its source label.
export const results = [
  { value: "20%", label: "faster design-to-dev handoff", note: "Lucid design system toolkit" },
  { value: "+20%", label: "engagement, +15% retention", note: "Park+, product analytics" },
  { value: "1.33s", label: "average eyes-off-road time", note: "BMW iDrive concept, usability test (n=14)" },
  { value: "Red Dot", label: "Design Concept Award 2025", note: "Aegis wearable wallet" },
];

export const experience = [
  {
    company: "Lucid Motors",
    role: "Product Designer II",
    period: "Jun 2025 – Present",
    place: "Newark, California",
    line: "Own UX/UI for mobile and in-vehicle features across Lucid Air, Gravity and Midsize. Built a design system toolkit that improved design-to-dev efficiency by 20%, and brought Figma, Claude and MCP into early exploration and prototyping.",
  },
  {
    company: "Park+",
    role: "Product Designer (UX/UI)",
    period: "Feb 2022 – Dec 2023",
    place: "Haryana, India",
    line: "Led end-to-end design for a car-owner super app. Reported +20% engagement, +15% retention and a 25% rise in survey satisfaction.",
  },
  {
    company: "BVAM Enterprise Travel Backpack",
    role: "Website Designer (UX/UI)",
    period: "Sep 2021 – Jan 2022",
    place: "Delhi, India",
    line: "Responsive e-commerce from research to high-fidelity UI: product discovery, checkout and account management.",
  },
  {
    company: "Sai Tour & Travel",
    role: "Product Designer (Contract)",
    period: "Jan 2021 – Aug 2021",
    place: "Chandigarh, India",
    line: "Responsive travel website covering package discovery, inquiry and booking flows.",
  },
];

export const awards = [
  "Red Dot Design Concept Award winner, 2025 (Aegis)",
  "Indigo Design Awards: two Gold, one Silver and one Bronze",
  "Recognised by Rookies 2025 and the James Dyson Award",
  "Best Mini App Design & Concept, Seam Social x SCAD Pro, 2024",
  "Secretary, SCAD Loop (Interactive Design Club)",
];

export const education = [
  { school: "Savannah College of Art and Design (SCAD)", degree: "MA, Interactive Design and Game Development", period: "2024 – 2025", note: "Interaction Design · GPA 4.0" },
  { school: "Sushant University", degree: "B.Des, Product Design", period: "2018 – 2022", note: "GPA 3.5" },
];

export const skills = [
  { group: "Product design", items: ["Mobile UX/UI", "Responsive web", "User journeys & flows", "Interaction design", "Information architecture", "High-fidelity UI", "Prototyping", "Visual design"] },
  { group: "Research & delivery", items: ["User research", "Usability testing", "A/B testing", "Design sprints", "Design documentation", "Developer handoff", "Cross-functional collaboration", "Product analytics"] },
  { group: "Systems & AI", items: ["Design systems", "Component libraries", "Accessibility", "Reusable UI patterns", "AI-assisted prototyping", "AI workflow integration", "MCP"] },
];

export const tools = ["Figma", "Framer", "Claude", "Claude Code", "Cursor", "Warp", "ChatGPT", "GitHub", "GitHub Copilot", "Vercel", "Miro", "Jira", "Confluence", "Photoshop", "Illustrator", "Notion"];
