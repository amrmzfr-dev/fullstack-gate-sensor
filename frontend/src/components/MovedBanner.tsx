import { ArrowUpRight } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import { NEW_APP_URL, openNewApp } from "@/lib/handoff";

// Shown in place of the gate button, which is turned off in this app so
// everyone has to use the door app to open the gate.
export const GATE_MOVED_MESSAGE = "Turned off here. Tap to open the gate in the new app (utils.czeros.tech)";

// A link to the office hub app that signs the person in there automatically
// (see lib/handoff.ts).
export function NewAppLink({
  className,
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <a href={NEW_APP_URL} onClick={openNewApp} className={className} style={style}>
      {children}
    </a>
  );
}

// The gate is now combined with the door app. This app stays live for now,
// but its gate button is turned off; the banner points everyone to the door
// app so they can switch over.
export function MovedBanner() {
  return (
    // Top padding includes the phone notch/status-bar area (the app is drawn
    // edge-to-edge with viewport-fit=cover), so the text is never hidden under it.
    <NewAppLink className="flex flex-none items-center justify-center gap-2 bg-primary px-4 pt-[calc(env(safe-area-inset-top)+0.625rem)] pb-2.5 text-center text-sm font-medium text-primary-foreground hover:opacity-90">
      <span>The gate is now combined with the door app. Tap here to open it at utils.czeros.tech</span>
      <ArrowUpRight className="size-4 flex-none" />
    </NewAppLink>
  );
}
