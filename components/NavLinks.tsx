"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Doc } from "./Icons";
import { profile } from "@/data/profile";

const nav = [
  { href: "/", label: "Work" },
  { href: "/about", label: "About" },
];

const base = "flex items-center gap-2 rounded-xl px-3.5 py-2 transition-colors";

// Primary nav. The current page gets the soft rounded highlight; others get it on hover.
export default function NavLinks() {
  const path = usePathname();
  const isActive = (href: string) => (href === "/" ? path === "/" || path.startsWith("/work") : path.startsWith(href));
  return (
    <nav aria-label="Primary" className="-mr-3.5 flex items-center gap-1">
      {nav.map((n) => (
        <Link
          key={n.href}
          href={n.href}
          aria-current={isActive(n.href) ? "page" : undefined}
          className={`${base} ${isActive(n.href) ? "bg-surface text-fg" : "text-muted hover:bg-surface hover:text-fg"}`}
        >
          {n.label}
        </Link>
      ))}
      <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={`${base} text-muted hover:bg-surface hover:text-fg`}>
        Resume <Doc />
      </a>
    </nav>
  );
}
