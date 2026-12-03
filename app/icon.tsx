import { ImageResponse } from "next/og";
import { abLogo } from "@/lib/ab-logo";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

// Browser-tab icon: the AB mark on white, so it reads in light and dark tab bars.
export default async function Icon() {
  const logo = await abLogo();
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#ffffff", borderRadius: 112 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={400} height={238} alt="" />
      </div>
    ),
    size,
  );
}
