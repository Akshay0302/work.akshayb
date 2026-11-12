import Link from "next/link";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/ai", label: "How I build" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 py-6 flex items-center justify-between">
      <Link href="/" className="font-serif text-2xl leading-none" aria-label="Akshay Bhatnagar, home">
        Akshay Bhatnagar
      </Link>
      <nav aria-label="Main" className="flex items-center gap-5 sm:gap-7 text-sm">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="text-muted hover:text-fg transition-colors">
            {l.label}
          </Link>
        ))}
        <a
          href="/Akshay-Bhatnagar-Resume.pdf"
          className="rounded-full border border-line px-4 py-1.5 text-fg hover:bg-fg hover:text-bg transition-colors"
        >
          Resume
        </a>
      </nav>
    </header>
  );
}
