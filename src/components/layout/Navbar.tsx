"use client";
import { useEffect } from "react";
import Shell from "./Shell";
export default function Navbar() {
  useEffect(() => {
    const set = (open: boolean) => {
      const panel = document.getElementById("openmenu");
      if (panel) panel.style.height = open ? "100%" : "";
      document.documentElement.classList.toggle("denava-sidebar-open", open);
    };
    const click = (e: Event) => {
      const t = e.target as HTMLElement;
      if (t.closest("[data-denava-action]")) e.preventDefault();
      if (t.closest('[data-denava-action="openmenu"]')) set(true);
      else if (t.closest('[data-denava-action="closemenu"], #openmenu .close-button, #openmenu .close-area, #openmenu a[href]:not([href^="#"])')) set(false);
    };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") set(false); };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("click", click); document.removeEventListener("keydown", key); set(false); };
  }, []);
  return <><Shell part="nav" /><Shell part="menu" /></>;
}
