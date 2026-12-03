"use client";

import { useState } from "react";
import { Mail } from "./Icons";

export default function CopyEmail({ email, className = "", icon = false }: { email: string; className?: string; icon?: boolean }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <button type="button" onClick={copy} className={`cursor-pointer ${icon ? "flex items-center gap-2.5" : "link"} ${className}`} aria-label={`Copy email address ${email}`}>
      {icon && <Mail />}
      <span aria-live="polite">{copied ? "Copied" : "Email"}</span>
    </button>
  );
}
