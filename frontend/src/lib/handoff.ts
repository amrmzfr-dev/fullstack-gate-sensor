import type { MouseEvent } from "react";

import { apiPost } from "@/lib/api";
import { getToken } from "@/lib/auth";
import { isOutdated } from "@/lib/autoUpdate";

export const NEW_APP_URL = "https://utils.czeros.tech";

interface HandoffResponse {
  url: string;
}

// Opens the office hub app already signed in as the same person: the backend
// makes a one-minute, one-use sign-in link for whoever is signed in here.
// Signed out, or if anything fails, it just opens the office hub normally.
export function openNewApp(event: MouseEvent<HTMLAnchorElement>): void {
  if (getToken() === null) return; // plain link
  event.preventDefault();
  void refreshThenGo();
}

// Set just before a refresh so the reloaded page carries on to the office hub.
const GO_AFTER_RELOAD_KEY = "gate-sensor-open-new-app";

// The tap first makes sure this is the newest version of the app (an old
// copy may be left open on the phone). If not, it refreshes and the fresh
// page continues the move by itself (resumeOpenNewApp).
async function refreshThenGo(): Promise<void> {
  if (await isOutdated()) {
    sessionStorage.setItem(GO_AFTER_RELOAD_KEY, "1");
    window.location.reload();
    return;
  }
  await goToNewApp();
}

async function goToNewApp(): Promise<void> {
  try {
    const response = await apiPost<HandoffResponse>("/auth/handoff", {});
    window.location.assign(response.url);
  } catch {
    window.location.assign(NEW_APP_URL);
  }
}

// Called once at start-up: finishes a tap that had to refresh first.
export function resumeOpenNewApp(): void {
  if (sessionStorage.getItem(GO_AFTER_RELOAD_KEY) === null) return;
  sessionStorage.removeItem(GO_AFTER_RELOAD_KEY);
  if (getToken() === null) {
    window.location.assign(NEW_APP_URL);
    return;
  }
  void goToNewApp();
}
