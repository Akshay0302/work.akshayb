import Link from "next/link";
import HeaderClock from "./HeaderClock";
import NavLinks from "./NavLinks";

export default function Header() {
  return (
    <header className="wrap relative z-20 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-[15px]">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
        <Link href="/" aria-label="Akshay Bhatnagar, back to home" className="-ml-2 rounded-xl p-2 transition-colors hover:bg-surface">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logos/ab.png" alt="AB" width={52} height={28} className="ab-logo h-7 w-auto" />
        </Link>
        <HeaderClock />
      </div>
      <NavLinks />
    </header>
  );
}
