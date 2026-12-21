import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "@/App";
import { startAutoUpdate } from "@/lib/autoUpdate";
import { resumeOpenNewApp } from "@/lib/handoff";
import "@/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    void navigator.serviceWorker.register("/sw.js");
  });
}

resumeOpenNewApp();
startAutoUpdate();
