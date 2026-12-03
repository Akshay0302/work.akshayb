// Real company marks for the Experience list. Sai Tour & Travel has no logo file, so it gets
// a blue tile with an airplane.
const files: Record<string, { src: string; pad?: number }> = {
  "Lucid Motors": { src: "/logos/lucid.jpg" }, // Lucid's own site icon
  "Park+": { src: "/logos/parkplus.jpg" }, // Park+ app icon
  "BVAM Enterprise Travel Backpack": { src: "/logos/bvam.jpg", pad: 3 }, // wordmark from the BVAM cover
};

export default function CompanyLogo({ name, size = 40 }: { name: string; size?: number }) {
  const box = { width: size, height: size };
  if (name.startsWith("Sai Tour")) {
    return (
      <span aria-hidden className="inline-flex shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white" style={box}>
        <svg width={size * 0.58} height={size * 0.58} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
        </svg>
      </span>
    );
  }
  const f = files[name];
  if (!f) return <span aria-hidden className="shrink-0 rounded-lg bg-surface" style={box} />;
  return (
    <span aria-hidden className="inline-flex shrink-0 overflow-hidden rounded-lg bg-black" style={{ ...box, padding: f.pad ?? 0 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={f.src} alt="" width={size} height={size} className="h-full w-full object-cover" />
    </span>
  );
}

// Project -> company logo. Projects with no company logo (Aegis, BMW iDrive, AirGlide and so on)
// use their own cover thumbnail as the mark.
const slugToLogo: Record<string, string> = {
  "lucid-motors": "Lucid Motors",
  "park-plus": "Park+",
  "bvam-ecommerce": "BVAM Enterprise Travel Backpack",
  "travel-website": "Sai Tour & Travel",
};

export function ProjectMark({ slug, cover, pos, size = 56 }: { slug: string; cover: string; pos?: string; size?: number }) {
  const name = slugToLogo[slug];
  if (name) return <CompanyLogo name={name} size={size} />;
  return (
    <span aria-hidden className="inline-flex shrink-0 overflow-hidden rounded-lg bg-surface" style={{ width: size, height: size }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cover} alt="" width={size} height={size} className="h-full w-full object-cover" style={{ objectPosition: pos ?? "50% 50%" }} />
    </span>
  );
}
