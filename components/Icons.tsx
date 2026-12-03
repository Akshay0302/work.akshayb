// Small stroke icons (1.5px), inheriting currentColor. No icon library needed.
const base = { width: 16, height: 16, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

export const Sun = () => (
  <svg {...base}><circle cx="12" cy="12" r="4" /><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4" /></svg>
);
export const Doc = () => (
  <svg {...base}><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></svg>
);
export const LinkedIn = () => (
  <svg {...base}><rect x="3" y="3" width="18" height="18" rx="4" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" /></svg>
);
export const Mail = () => (
  <svg {...base}><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>
);
export const Building = () => (
  <svg {...base}><path d="M5 21V5l8-2v18M13 9h6v12M3 21h18M8 8h2M8 12h2M8 16h2" /></svg>
);
export const Sparkle = () => (
  <svg {...base}><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z" /></svg>
);
export const Award = () => (
  <svg {...base}><circle cx="12" cy="9" r="5" /><path d="m8.5 13.5-1.5 7.5 5-3 5 3-1.5-7.5" /></svg>
);
export const Archive = () => (
  <svg {...base}><rect x="3" y="4" width="18" height="5" rx="1.5" /><path d="M5 9v10h14V9M10 13h4" /></svg>
);
export const HalfCircle = () => (
  <svg {...base} width={20} height={20}><circle cx="12" cy="12" r="8.5" /><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor" /></svg>
);

// Weather icons
export const Moon = () => (
  <svg {...base}><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z" /></svg>
);
export const Cloud = () => (
  <svg {...base}><path d="M7 18a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 8.5 4.5 4.5 0 0 1 17.5 18z" /></svg>
);
export const CloudSun = () => (
  <svg {...base}><path d="M7.5 19a3.5 3.5 0 0 1-.4-7A5 5 0 0 1 17 12.5 3.3 3.3 0 0 1 16.5 19z" /><path d="M9 4v1.5M3.8 6.3l1 1M2.5 11.5H4M14.2 6.3l-1 1" /></svg>
);
export const CloudRain = () => (
  <svg {...base}><path d="M7 15a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 5.5 4.5 4.5 0 0 1 17.5 15z" /><path d="M8 18l-1 2M12 18l-1 2M16 18l-1 2" /></svg>
);
export const CloudSnow = () => (
  <svg {...base}><path d="M7 15a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 5.5 4.5 4.5 0 0 1 17.5 15z" /><path d="M8 18.5v.01M12 20v.01M16 18.5v.01" strokeWidth={2.2} /></svg>
);
export const CloudStorm = () => (
  <svg {...base}><path d="M7 15a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 5.5 4.5 4.5 0 0 1 17.5 15z" /><path d="m12 15-2 3.5h3L11 22" /></svg>
);
export const CloudFog = () => (
  <svg {...base}><path d="M7 14a4 4 0 0 1-.5-8A5.5 5.5 0 0 1 17 4.5 4.5 4.5 0 0 1 17.5 14z" /><path d="M5 17.5h14M8 21h8" /></svg>
);

export const ClockIcon = () => (
  <svg {...base}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
);
export const Refresh = () => (
  <svg {...base} width={20} height={20}><path d="M20 12a8 8 0 1 1-2.6-5.9" /><path d="M20 4v4.5h-4.5" /></svg>
);

// Reading-depth icons: one page, an open book, a stack of books.
export const PageIcon = () => (
  <svg {...base} width={16} height={16}><path d="M7 3.5h7l4 4V20.5H7z" /><path d="M14 3.5V8h4" /></svg>
);
export const BookIcon = () => (
  <svg {...base} width={16} height={16}><path d="M12 6.5C10.5 5 8 4.5 4.5 4.5v13c3.5 0 6 .5 7.5 2 1.5-1.5 4-2 7.5-2v-13c-3.5 0-6 .5-7.5 2z" /><path d="M12 6.5v13" /></svg>
);
export const BooksIcon = () => (
  <svg {...base} width={16} height={16}><path d="M5 4v16M9.5 4v16" /><rect x="3.5" y="4" width="7.5" height="16" rx="1" /><path d="m14.5 5.5 3.7-1 3 14.3-3.7 1z" /></svg>
);
