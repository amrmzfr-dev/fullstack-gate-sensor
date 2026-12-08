import { ArrowUpRight } from "lucide-react";

const NEW_APP_URL = "https://utils.czeros.tech";

// The gate is now combined with the door app. This app stays live and keeps
// working; the banner points everyone to the door app so they can switch over.
export function MovedBanner() {
  return (
    <a
      href={NEW_APP_URL}
      className="flex items-center justify-center gap-2 bg-primary px-4 py-2.5 text-center text-sm font-medium text-primary-foreground hover:opacity-90"
    >
      <span>The gate is now combined with the door app. Open it at utils.czeros.tech</span>
      <ArrowUpRight className="size-4 flex-none" />
    </a>
  );
}
