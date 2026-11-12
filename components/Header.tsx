import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/ai", label: "How I build" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 mix-blend-difference text-white">
      <div className="flex items-center justify-between px-5 sm:px-8 py-4">
        <Link href="/" aria-label="Akshay Bhatnagar, home" className="block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="AB logo" width={44} height={44} className="h-11 w-11 invert" />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 sm:gap-8">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="label py-2 hover:opacity-60 transition-opacity">{n.label}</Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
