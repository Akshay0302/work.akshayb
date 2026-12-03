"use client";

import PillSlider from "./PillSlider";
import { useThemeT, previewTheme, commitTheme, nearest } from "@/lib/theme";

const stops = [{ label: "Light" }, { label: "Warm" }, { label: "Dark" }];

// Page theme control: drag to blend Light, Warm and Dark live; release to settle. Haptic tick on each theme.
export default function ThemeSlider({ labels = true, className = "" }: { labels?: boolean; className?: string }) {
  const t = useThemeT();
  return (
    <PillSlider
      t={t}
      stops={stops}
      onPreview={previewTheme}
      onCommit={commitTheme}
      ariaLabel="Page theme, from light to dark"
      valueText={stops[nearest(t)].label}
      labels={labels}
      className={className}
    />
  );
}
