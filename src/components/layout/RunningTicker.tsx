"use client";
import { useEffect } from "react";
import Shell from "./Shell";
export default function RunningTicker() {
  useEffect(() => {
    const el = document.querySelector<HTMLElement>(".denava-running-window");
    if (!el) return;
    el.style.setProperty("--dnv-ticker-run", "40s");
    el.style.setProperty("--dnv-ticker-enter", "0s");
    el.classList.add("denava-running-ready");
  }, []);
  return <Shell part="ticker" />;
}
