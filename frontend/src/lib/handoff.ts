import type { MouseEvent } from "react";

import { apiPost } from "@/lib/api";
import { getToken } from "@/lib/auth";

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
  void apiPost<HandoffResponse>("/auth/handoff", {})
    .then((response) => {
      window.location.assign(response.url);
    })
    .catch(() => {
      window.location.assign(NEW_APP_URL);
    });
}
