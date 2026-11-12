const f = (file: string) => `https://framerusercontent.com/images/${file}`;

export type Section = { title: string; body: string };

export type Project = {
  slug: string;
  company: string;
  year: string;
  title: string;
  hook: string;
  kind: string;
  problem?: string;
  role?: string;
  solution?: string;
  result?: string;
  resultNote?: string;
  tags: string[];
  cover: string;
  pos?: string;
  facts: { label: string; value: string }[];
  sections: Section[];
  images: string[];
  links?: { label: string; href: string }[];
};

export const flagships: Project[] = [
  {
    slug: "lucid-motors",
    hook: "The screens inside a Lucid.",
    kind: "Lucid Motors",
    company: "Lucid Motors",
    year: "2025 – Present",
    title: "In-vehicle apps for Lucid Air, Gravity and Midsize",
    problem: "Drivers need simple, glanceable apps in the car, and engineers need designs they can build without rework.",
    role: "Product Designer II. Own the Dialer, Application Settings, Premium Subscriptions and Navigation features.",
    solution:
      "Designed and tested in-vehicle apps in real cars. Our team builds AI workflows and uses the Figma MCP to turn designs into working, code-ready prototypes quickly.",
    result: "20% faster design-to-dev handoff",
    resultNote: "Team delivery metric",
    tags: ["HMI", "Automotive", "Product Designer II"],
    cover: f("Vhm3Vo2LDomvwbbIbJeeP9zWgc.jpeg"),
    pos: "50% 100%",
    facts: [
      { label: "Timeline", value: "June 2025 – Present" },
      { label: "Role", value: "Product Designer II" },
      { label: "Platform", value: "In-vehicle HMI, mobile" },
      { label: "Tools", value: "Figma, Figma MCP, ProtoPie, Jira, Confluence" },
    ],
    sections: [
      {
        title: "What I do",
        body: "I design key in-car apps like the Dialer, Application Settings, Premium Subscriptions and navigation features across the Midsize, Air and Gravity models. I test them in real vehicles to make sure they feel simple and easy to use, and I work closely with engineers to bring them to life smoothly.",
      },
      {
        title: "AI-assisted workflow",
        body: "Our team creates AI workflows and uses the Figma MCP to bring ideas and designs to life as working prototypes. It shortens the distance between a design decision and something engineers can run and test.",
      },
      {
        title: "Collaboration",
        body: "Strong cross-team collaboration: improving communication, supporting developers and making sure designs integrate smoothly. Also run in-vehicle navigation testing and support the design team through validation and iteration.",
      },
      {
        title: "A note on confidentiality",
        body: "The product work is under NDA, so there are no screens here. The video linked below is Lucid's public walkthrough of the latest UX refresh our team worked on.",
      },
    ],
    images: [
      f("KOr04cqIfO4E1rOa9vwHXTXrlhg.webp"),
      f("tEBnP7nd2eGf3uP1xxDWOxEsik.png"),
      f("r9qxKsi7T9JMTbLnFYppcOFIM0.webp"),
      f("AnsKjpwjatewLe4GH87xWI7eCA.webp"),
    ],
    links: [
      { label: "Watch the UX 3.6 walkthrough", href: "https://youtu.be/MsUjp7sQyLI" },
      { label: "Read Lucid's UX 3.6 article", href: "https://lucidmotors.com/stories/lucid-gravity-ux-3-6" },
    ],
  },
  {
    slug: "park-plus",
    hook: "One app for everything your car needs.",
    kind: "Park+",
    company: "Park+",
    year: "2022 – 2023",
    title: "Car servicing inside a car-owner super app",
    problem: "Booking a car service was frustrating: hard to schedule, impersonal and poorly communicated. Booking drop-off was high and repeat servicing low.",
    role: "Product Designer (UX/UI), end to end.",
    solution:
      "A simple booking, payment and tracking flow that connects users to their preferred dealership, plus a design system, a homepage redesign and festive themes.",
    result: "+20% engagement, +15% retention",
    resultNote: "Across two years of product work",
    tags: ["Mobile", "Super app", "Lead UX/UI"],
    cover: f("jIs1Vw8OWJedzJ55Qbh5afYJanU.png"),
    facts: [
      { label: "Timeline", value: "Feb 2022 – Dec 2023" },
      { label: "Role", value: "Product Designer (UX/UI)" },
      { label: "Platform", value: "Mobile app" },
      { label: "Focus", value: "Booking, payments, tracking, design system" },
    ],
    sections: [
      {
        title: "Challenge",
        body: "The Park+ car servicing module struggled with user engagement, high booking drop-off and low repeat servicing. A streamlined process was essential to match what users expected and to improve the platform's ROI.",
      },
      {
        title: "Objectives",
        body: "Raise daily active users and platform engagement. Increase the booking completion rate by minimising drop-offs. Maximise profitability through operational efficiency and better retention.",
      },
      {
        title: "Solution",
        body: "A personalised dealership journey with seamless service bookings, an intuitive flow for booking, payments and tracking, and transparent communication. Built on a cohesive design system: icon library, type scale, colour palette and a component set covering checkboxes, radios, dropdowns, search and inputs.",
      },
      {
        title: "More Park+ work",
        body: "Redesigned the app homepage to lift daily active users. Designed festive themes (Diwali, Holi, Christmas, Republic Day, Independence Day) with splash screens to deepen the emotional connection with users.",
      },
      {
        title: "What I learned",
        body: "Working with a brand partner under tight deadlines sharpened my collaboration, communication and negotiation. Crafting visuals and refining flows is a blend of creativity and strategy.",
      },
    ],
    images: [
      f("DNXkAgh94MAsU9EHxgHvhobiNc.webp"),
      f("lI97Intc8LMrzBnLbuQOkylKjsk.webp"),
      f("l7kqZI8sOHjHllUfNxCRqSTpmQ.webp"),
      f("amU8jHOK4J6YAkekhQJsEE6eq0I.webp"),
      f("ijYozuMvUssqaZNzmZTWdpiNdYY.webp"),
      f("72OrVpsbHNIeOMcvlXWkyQGYME.webp"),
      f("N0kpwnb4XggDgXFLJnrchqFLAQ.webp"),
      f("G9TrXgNapOaUEbOn3oPgVoajvZA.webp"),
      f("Rkyh9I6FY1qptaW4ZdRcUKDRE.webp"),
      f("Ecu4J29Cfd2sqT9fDfF1fxr03g.webp"),
      f("c0yTbSBpy2RX68fl7jEOwRGVSo.webp"),
      f("zCnc7p1mhasfA2k4eWfBj634igI.webp"),
    ],
  },
  {
    slug: "aegis",
    hook: "A crypto wallet you wear.",
    kind: "Red Dot winner",
    company: "Aegis",
    year: "2025",
    title: "A wearable crypto wallet, designed in 4 days",
    problem: "Many users struggle to store and manage cryptocurrency securely, especially for everyday transactions.",
    role: "Lead Product Designer and Project Manager.",
    solution:
      "A wrist-worn hardware wallet with a companion app: secure storage, social savings pools and instant block or secure controls.",
    result: "Red Dot Award winner",
    resultNote: "Startup competition, 4-day sprint",
    tags: ["FinTech", "Hardware + app", "Lead Designer"],
    cover: f("7YqxeFWFmoaicQv9T5CoWQ0AHtk.webp"),
    facts: [
      { label: "Timeline", value: "4 days, Jan 2025" },
      { label: "Role", value: "Lead Product Designer and PM" },
      { label: "Team", value: "6 designers" },
      { label: "Tools", value: "Figma, Rhino 3D, KeyShot, Adobe Suite" },
    ],
    sections: [
      {
        title: "Context",
        body: "Cryptocurrency has around 18.7 million daily users, but people struggle with security and management. Aegis combines security, convenience and style in one wearable.",
      },
      {
        title: "Process",
        body: "Research: identified pain points like phishing scams and private key management. Ideation: a wearable with a secure chip and a companion app. Design: a premium titanium device with swappable straps. Testing: security and usability testing followed by feedback iterations.",
      },
      {
        title: "Major pain points",
        body: "Insecure storage for daily use. Phishing and malware aimed at private keys. Online wallets that put private keys at risk.",
      },
      {
        title: "Features",
        body: "Swappable straps for personalisation. Easy storage and management of crypto. Social savings pools. Monitor status, secure or block the bracelet instantly.",
      },
      {
        title: "Branding",
        body: "A modern, secure identity for the future of crypto, built on a sophisticated colour palette and the Space Grotesk typeface.",
      },
    ],
    images: [
      f("xndZkrpiPfbwTQ9cvmnwws3VLE.png"),
      f("5x7ulmEijW8VfoJlBgP9Z1UoxlE.png"),
      f("VDgqbNLkOg3ORSXSG2AuKpY07E.png"),
      f("DzF5kHjz4E6daZQ2GZ6ggPJshcc.png"),
      f("VcjhaOn3caI0oT6Qskn9EfH2lU.png"),
      f("eUEpPtpIMqcJhSlEqL3OZjBtxTw.png"),
      f("rIp1V9rgLz0DIedSEx5FdIHDQM.png"),
      f("K1cOKTDTOO3Zw9yaPNWw03ePo4.png"),
      f("WuG5R3baDemRohEvQnkPWTpXEc.png"),
      f("NsnpevfZWbDlrLQati38wFcEzk.webp"),
      f("TvG3ZGyJV6EBIWBBt3u6IwsJtPA.webp"),
      f("ez4rLOAuPq4MGqWd98isbS9POA.webp"),
    ],
  },
  {
    slug: "bmw-idrive",
    hook: "An iDrive that goes quiet at speed.",
    kind: "SCAD project",
    company: "BMW iDrive",
    year: "2024",
    title: "Redesigning iDrive to reduce driver distraction",
    problem: "BMW's infotainment system is complex, which distracts drivers and compromises safety.",
    role: "Led design and research on a four-person SCAD team.",
    solution:
      "Three features: Focus Mode that dims the UI at speed, a simplified Climate Control, and resizable widgets with saved presets.",
    result: "12 of 14 users chose widget resizing",
    resultNote: "Usability test, n=14. Climate task 14s vs 38s benchmark. Focus Mode 1.33s vs 2s benchmark.",
    tags: ["Automotive", "UX research", "Lead Designer"],
    cover: f("1RSBnrURR79qM4GgbewDw5tcf3Q.webp"),
    facts: [
      { label: "Timeline", value: "4 weeks, Feb – Mar 2024" },
      { label: "Role", value: "Lead Product Designer and PM" },
      { label: "Team", value: "4 designers" },
      { label: "Tools", value: "Figma, Google Forms, Adobe Suite" },
    ],
    sections: [
      {
        title: "Research",
        body: "Shadowed drivers at a BMW dealership to observe how people use infotainment, voice commands and alerts. Interviewed 14 BMW owners about mental overload, near-misses and stress triggers. Affinity-mapped 150+ data points into themes like ease of access and easy navigation.",
      },
      {
        title: "Design",
        body: "Sketched on paper and digitally, tested paper prototypes first, then built and tested digital ones. Built a design system with anatomy and components.",
      },
      {
        title: "Testing and iteration",
        body: "Ran usability tests under real driving conditions, following AAM guidelines. Sliders were hard to use while driving, so we replaced them with tap controls. Crowded buttons were re-spaced after testing. Users liked the UI dimming at speed and wanted focus mode.",
      },
      {
        title: "Solution",
        body: "Focus Mode: above 50 km/h the UI and speedometer dim to a red hue to cut visual clutter. Climate Control: key controls on the main screen, placed using interaction function priority analysis. Widget Resizing: enlarge what you use, shrink what you don't, and save layouts as presets.",
      },
      {
        title: "What we learned",
        body: "Improvisation matters when resources are limited. Test early and often. Reduce cognitive load.",
      },
    ],
    images: [
      f("WWyZh87aTCaJr72gwgGsKDi4FHQ.jpg"),
      f("PfUoAtJ8e6PdNFMT9y2anQw1Y.webp"),
      f("uZbjSxUqqOHIfYHuaOapYfzB8o0.webp"),
      f("N1iIExeiu3U050bItbMLgd3f2k.webp"),
      f("3vCG0AgnaeEz0uLhHcbJF8TvMs.webp"),
      f("0vxbZoppdO4mUvu88i6yZbR5dU.webp"),
      f("JmhhgEfGliSYIjkn0rrVyKsn4U.webp"),
      f("ANAVKPpEiQcLJqcnl81Y01zIOpQ.webp"),
      f("tyCSL1RYLWmXwvfS4tjz1PiUUg.webp"),
      f("AoNnsxrbzhoF8u4nX7OWp7dsXs.webp"),
      f("lH1OUcmD6s2iXCM2qVAK2KkXQ.webp"),
      f("CNYop6Ckucig0rSP5AG1ssULYs.webp"),
    ],
  },
  {
    slug: "bvam-ecommerce",
    hook: "Backpacks, made easy to shop.",
    kind: "E-commerce",
    company: "BVAM Enterprises",
    year: "2021 – 2022",
    title: "E-commerce catalogue redesign for a backpack brand",
    problem: "A growing range of backpacks, duffels and accessories was hard to browse and compare.",
    role: "Product Designer.",
    solution:
      "A cleaner catalogue organised by use case (laptop, travel, gym, biker and corporate), with clear product cards and a best-sellers shelf.",
    result: "Catalogue structured across 5 collections",
    tags: ["E-commerce", "Web", "Product Designer"],
    cover: f("9ImvSn4kuNDPvtU2qY5kaqfc.png"),
    facts: [
      { label: "Timeline", value: "Sept 2021 – Jan 2022" },
      { label: "Role", value: "Product Designer" },
      { label: "Platform", value: "Web" },
      { label: "Scope", value: "Catalogue, collections, product cards" },
    ],
    sections: [
      {
        title: "Approach",
        body: "Reorganised the catalogue around how people shop: by use. Collections cover laptop, travel and gym bags, with biker and corporate ranges and a best-sellers section. Product cards put the name, key features and capacity first.",
      },
    ],
    images: [
      f("pfPthuTwu2BEBrgUywOiI0xgQo.png"),
      f("rpiJMxfKENoA0zCWgzqQlE50P44.png"),
      f("TSazKmITGzNsf5e2SaI4Xn7v1k.png"),
      f("SFu4V44jCUgzFB2Jbz2vK5gb9nM.png"),
    ],
  },
];

export const others: Project[] = [
  {
    slug: "airglide",
    hook: "An airport cart that knows your gate.",
    kind: "Concept",
    company: "AirGlide",
    year: "2024",
    title: "In-world interface for an interactive airport cart",
    tags: ["In-world UI", "Travel"],
    cover: f("9oDkOM4nOdgMhHTe0zr0cVAVyOA.webp"),
    facts: [
      { label: "Timeline", value: "Mar – May 2024" },
      { label: "Type", value: "In-world interface design" },
    ],
    sections: [
      { title: "Problem", body: "Airports are stressful: confusing layouts, luggage to manage and no real-time flight updates." },
      { title: "How might we", body: "Create a seamless airport experience with an interactive, multi-purpose cart that handles navigation, live flight information, luggage and children." },
      { title: "What it solves", body: "Flight delays and cancellations. Unclear communication. Baggage issues. Navigating the terminal." },
    ],
    images: ["Zk5qs4XjJa8ZAt9MExTl2nAA.jpg","MbaQ5h0f4yND7UR3tsGvr69zsVc.jpg","fkhomeeKj5UMZRAlPun8GYvo.jpg","dGZ5MgMLUXVOsGZlPLpk2hZ2m8I.jpg","YkBfhhxaMyknrKyjZq0nUGkdvAU.jpg","DqVznrNKcM2jVEwNCtH2XEnpM.jpg","rvO2y9yi2kgjxMx0JDoZnfYK7Y.jpg"].map(f),
  },
  {
    slug: "realsense-xr",
    hook: "AI instructions, floating in your glasses.",
    kind: "Extended reality",
    company: "Realsense XR",
    year: "",
    title: "An AI guide for XREAL Air 2 Ultra AR glasses",
    tags: ["XR", "AI"],
    cover: f("vxye3ZkFbpUb2zOaS3WlE1iLYGI.webp"),
    facts: [{ label: "Platform", value: "XREAL Air 2 Ultra AR glasses" }],
    sections: [
      { title: "Idea", body: "Step-by-step visual guidance for complex tasks: cooking, car repairs, music production, medical procedures and more." },
      { title: "Key features", body: "Visual guidance overlaid on the display. Works across many tasks. Hands-free voice interaction. Learns from user feedback." },
    ],
    images: ["6qGznwJiceLcY92WGSAS7S2anI.webp","QohgdcTCwEUZY8yn1CPHM9SHV8.webp","Am7Z6ddIzuLnNORD9eByhUR89ug.webp","Q4zsnTQ1UhCu2t0WmTRaUsrY2Yc.webp","RJ7hSFEiow9vnZRdEZfppUeJHe0.webp","IzfsVWsEufRekesc0mCwfWZapxA.webp","yxjcS5R7rx0JNeMlNT9Hty97Q.webp"].map(f),
  },
  {
    slug: "360-delivery",
    hook: "Every delivery app, compared in one.",
    kind: "Mobile app",
    company: "360 Delivery",
    year: "",
    title: "Compare delivery prices and times in one place",
    tags: ["Mobile", "B2C"],
    cover: f("QvdE7lez767kA55NLm894QWT4WU.webp"),
    facts: [{ label: "Platform", value: "Mobile app" }],
    sections: [
      { title: "Challenge", body: "Too many meal delivery apps, plus delays, leave users confused about where to order." },
      { title: "Solution", body: "One list that merges services like Uber Eats and Food Panda. Sort by speed, discounts or total cost." },
    ],
    images: ["jOcgAqdYOBDsOna7padrQTzMnc.png","jhInmgqvEOwDdRMVEsrGYNOSw.webp","PI3RX490K5vS5kzKnWVC3MlLa4.webp","r08VESrwv3bIQ5iwX1BdM8xhU.webp","8m2JMFhIIfy5znlwzMrUu0ETdT0.webp","vf64ZXENJRxFpmCDw3fihijpY.webp"].map(f),
  },
  {
    slug: "ez-brush",
    hook: "Brushing, turned into a game.",
    kind: "Mobile app",
    company: "EZ Brush",
    year: "",
    title: "A smart oral care app for busy people",
    tags: ["Mobile", "Health"],
    cover: f("saFC3vV7rUQevO6Uu0ZTauw8atU.webp"),
    facts: [{ label: "Platform", value: "Mobile app" }],
    sections: [
      { title: "Idea", body: "Personalised brushing routines, real-time tracking and gamification for people too busy to keep a routine." },
    ],
    images: ["saFC3vV7rUQevO6Uu0ZTauw8atU.webp","FiB7yXYE9MuJH6RXqzP3jQisK8.webp"].map(f),
  },
  {
    slug: "travel-website",
    hook: "Travel packages, easier to explore.",
    kind: "Web",
    company: "Travel website",
    year: "2021",
    title: "Landing page redesign for a tour operator",
    tags: ["Web", "Redesign"],
    cover: f("iJrghARjj5pU854e9PjwpYGya3U.webp"),
    facts: [
      { label: "Timeline", value: "Jan – Aug 2021" },
      { label: "Role", value: "Website Designer" },
    ],
    sections: [
      { title: "Where it started", body: "This project began my move from industrial design into digital product design." },
      { title: "Reimagined", body: "How I would redesign the landing page today, with current UX principles and visual design." },
    ],
    images: ["aC13xWGxIUhWkgJdg7sXoCtTnE.webp","XKN1PIGMtaPjeOyBYBcN8mIMJw.webp","wBzV6HzvoRPRPRHK7PAUgK6UeD8.webp","f1d17FjgYLuJ65FMTvjd15mhNJ4.webp","uQnuo39MlNc8hznZUet4SsKkLD4.webp","WyXNWYwc8iS9Vu0YF8HmVTXk8.webp"].map(f),
  },
];

export const all: Project[] = [...flagships, ...others];

export const links = {
  email: "Design.akshayb@gmail.com",
  linkedin: "https://www.linkedin.com/in/akshay-bhatnagar03/",
  resume: "https://drive.google.com/file/d/1bYAgzzNVPqKYzat-dvCude2w3uO2j5p6/view?usp=drive_link",
};
