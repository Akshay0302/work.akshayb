"use client";

import { useEffect, useState } from "react";

type Zone = "dubai" | "california";

// Newark, California is in the Pacific time zone.
const tzs: Record<Zone, string> = { dubai: "Asia/Dubai", california: "America/Los_Angeles" };

// Live 12-hour time for a zone. Renders a placeholder first so server and client HTML match.
export default function Clock({ zone = "dubai" }: { zone?: Zone }) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: tzs[zone] });
    const tick = () => setTime(fmt.format(new Date()).replace(/\s/g, " "));
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, [zone]);

  return <span suppressHydrationWarning>{time}</span>;
}
