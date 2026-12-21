import { ArrowUpRight } from "lucide-react";

export const NEW_APP_URL = "https://utils.czeros.tech";

// Shown in place of the gate button, which is turned off in this app so
// everyone has to use the door app to open the gate.
export const GATE_MOVED_MESSAGE = "Turned off here. Open the gate in the new app at utils.czeros.tech";

// The gate is now combined with the door app. This app stays live for now,
// but its gate button is turned off; the banner points everyone to the door app so they can switch over.
export function MovedBanner() {
  return (
    // Top padding includes the phone notch/status-bar area (the app is drawn
    // edge-to-edge with viewport-fit=cover), so the text is never hidden under it.
    <a
      href={NEW_APP_URL}
      className="flex flex-none items-center justify-center gap-2 bg-primary px-4 pt-[calc(env(safe-area-inset-top)+0.625rem)] pb-2.5 text-center text-sm font-medium text-primary-foreground hover:opacity-90"
    >
      <span>The gate is now combined with the door app. Open it at utils.czeros.tech</span>
      <ArrowUpRight className="size-4 flex-none" />
    </a>
  );
}
