"use client";

import { useRouter } from "next/navigation";

// Goes back to wherever you came from (same page, same scroll, same tab).
// If you landed here directly, it falls back to the Work section on the home page.
export default function BackLink({ fallback = "/#work", children }: { fallback?: string; children: React.ReactNode }) {
  const router = useRouter();
  const onClick = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // keep open-in-new-tab working
    e.preventDefault();
    let internal = false;
    try { internal = sessionStorage.getItem("internal-nav") === "1" && window.history.length > 1; } catch {}
    if (internal) router.back();
    else router.push(fallback);
  };
  return (
    <a href={fallback} onClick={onClick} className="-ml-3 inline-block rounded-xl px-3 py-1.5 text-muted transition-colors hover:bg-surface hover:text-fg">
      {children}
    </a>
  );
}
