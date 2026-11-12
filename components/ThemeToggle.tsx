"use client";

export default function ThemeToggle() {
  const toggle = () => {
    const el = document.documentElement;
    const next = el.getAttribute("data-theme") === "light" ? "dark" : "light";
    el.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button type="button" onClick={toggle} aria-label="Switch between dark and light mode" className="label flex items-center gap-2 py-2 cursor-pointer">
      <span aria-hidden className="inline-block h-3 w-3 rounded-full border border-current" style={{ background: "linear-gradient(90deg, currentColor 50%, transparent 50%)" }} />
      Theme
    </button>
  );
}
