// Reloads the app when a new version has been deployed, so people never sit
// on an old copy (e.g. a home-screen app left open in the background).
// Each build gives the main script a new hashed name, so comparing the
// script named in the live index.html with the one this page loaded is
// enough to tell.
const CHECK_EVERY_MS = 60_000;

function loadedScript(): string | null {
  const script = document.querySelector<HTMLScriptElement>('script[type="module"][src*="/assets/"]');
  return script ? new URL(script.src, window.location.href).pathname : null;
}

async function liveScript(): Promise<string | null> {
  const response = await fetch("/index.html", { cache: "no-store" });
  if (!response.ok) return null;
  const html = await response.text();
  const match = /<script[^>]+type="module"[^>]+src="([^"]*\/assets\/[^"]+)"/.exec(html)
    ?? /<script[^>]+src="([^"]*\/assets\/[^"]+)"[^>]+type="module"/.exec(html);
  return match ? new URL(match[1], window.location.href).pathname : null;
}

// True when a newer version than this page is live.
export async function isOutdated(): Promise<boolean> {
  const current = loadedScript();
  if (current === null) return false;
  try {
    const live = await liveScript();
    return live !== null && live !== current;
  } catch {
    return false;
  }
}

export function startAutoUpdate(): void {
  const current = loadedScript();
  if (current === null) return; // dev server: no hashed bundle

  let checking = false;
  const check = async () => {
    if (checking || document.visibilityState !== "visible") return;
    checking = true;
    try {
      const live = await liveScript();
      if (live !== null && live !== current) window.location.reload();
    } catch {
      // Offline: try again next time.
    } finally {
      checking = false;
    }
  };

  document.addEventListener("visibilitychange", () => void check());
  window.addEventListener("focus", () => void check());
  window.setInterval(() => void check(), CHECK_EVERY_MS);
}
