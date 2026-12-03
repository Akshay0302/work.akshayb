// Short tick on supported devices (Android Chrome and similar). iOS Safari and desktop browsers
// do not expose vibration, so this quietly does nothing there.
export function tick(ms = 10) {
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(ms);
  } catch {}
}
