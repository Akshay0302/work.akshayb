import { links } from "@/data/projects";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line px-5 sm:px-8 pt-14 pb-10">
      <p className="label text-muted">Open to product design roles in Dubai &amp; the UAE</p>
      <a href={`mailto:${links.email}`} className="display mt-4 block text-[clamp(3.5rem,13vw,13rem)] hover:italic hover:text-accent transition-colors">
        Say hello<span aria-hidden> ↗</span>
      </a>
      <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          <li><a className="label hover:text-accent" href={`mailto:${links.email}`}>{links.email}</a></li>
          <li><a className="label hover:text-accent" href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a className="label hover:text-accent" href={links.resume} target="_blank" rel="noopener noreferrer">Resume</a></li>
        </ul>
        <p className="label text-muted">© {new Date().getFullYear()} Akshay Bhatnagar</p>
      </div>
    </footer>
  );
}
