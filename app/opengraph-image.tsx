import { ImageResponse } from "next/og";
import { abLogo } from "@/lib/ab-logo";
import { profile } from "@/data/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Akshay Bhatnagar, Product Designer. Mobile products and AI workflows.";

// Share thumbnail (links, LinkedIn, Slack, iMessage): AB mark, name, positioning line.
export default async function OG() {
  const logo = await abLogo();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fafaf8", color: "#151515", padding: 72 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={150} height={89} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#5f5e58", marginBottom: 20 }}>{`${profile.name} · Product Designer`}</div>
          <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.12, letterSpacing: -2, maxWidth: 1000 }}>{profile.headline}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", fontSize: 28, color: "#5f5e58" }}>
          <div style={{ width: 16, height: 16, borderRadius: 8, background: "#22a06b", marginRight: 14 }} />
          {`${profile.relocation} · work.akshayb.com`}
        </div>
      </div>
    ),
    size,
  );
}
