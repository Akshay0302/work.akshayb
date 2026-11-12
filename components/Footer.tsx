export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1120px] px-5 sm:px-8 mt-24 pb-12 pt-10 border-t border-line">
      <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-serif text-3xl sm:text-4xl leading-tight">Let&rsquo;s build something good.</p>
          <p className="mt-2 text-muted text-sm">Open to product design roles in Dubai and the UAE.</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
          <li><a className="underline underline-offset-4" href="mailto:Design.akshayb@gmail.com">Design.akshayb@gmail.com</a></li>
          <li><a className="underline underline-offset-4" href="https://www.linkedin.com/in/akshaybhatnagar/" rel="noopener">LinkedIn</a></li>
          <li><a className="underline underline-offset-4" href="/Akshay-Bhatnagar-Resume.pdf">Resume</a></li>
        </ul>
      </div>
      <p className="label mt-10">© {new Date().getFullYear()} Akshay Bhatnagar</p>
    </footer>
  );
}
