import Link from "next/link";
import ThemeSlider from "./ThemeSlider";
import CopyEmail from "./CopyEmail";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="wrap grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="label text-muted">Contact</p>
          <p className="mt-3 flex gap-5 text-sm">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
            <CopyEmail email={profile.email} />
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="link">Resume</a>
          </p>
          <p className="mt-4 text-sm text-muted">{profile.based} · {profile.relocation}</p>
        </div>
        <div>
          <p className="label text-muted">Pages</p>
          <p className="mt-3 flex gap-5 text-sm">
            <Link href="/work" className="link">Work</Link>
            <Link href="/about" className="link">About</Link>
          </p>
        </div>
        <div>
          <p className="label text-muted">Change the page theme</p>
          <ThemeSlider className="mt-4" />
        </div>
      </div>
      <div className="wrap flex flex-wrap items-center justify-between gap-3 border-t border-line py-6 text-xs text-muted">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>
          Designed and built with Claude Code. <Link href="/about#built" className="link">Learn how this portfolio was built</Link>
        </p>
      </div>
    </footer>
  );
}
