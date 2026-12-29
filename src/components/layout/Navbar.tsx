"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Shell from "./Shell";
import { toLocal } from "@/lib/constants/localRoutes";
export default function Navbar() {
  const router = useRouter();
  useEffect(() => {
    const set = (open: boolean) => {
      const panel = document.getElementById("openmenu");
      if (panel) panel.style.height = open ? "100%" : "";
      document.documentElement.classList.toggle("denava-sidebar-open", open);
    };
    const click = (e: Event) => {
      const t = e.target as HTMLElement;
      // buka/tutup submenu tanpa pindah halaman
      const sub = t.closest<HTMLElement>("[data-denava-mobile-toggle]");
      if (sub) {
        e.preventDefault();
        const list = sub.parentElement?.querySelector(":scope > ul") ?? sub.nextElementSibling;
        const open = list?.classList.toggle("is-open") ?? false;
        sub.parentElement?.classList.toggle("is-open", open);
        sub.setAttribute("aria-expanded", String(open));
        return;
      }
      // tautan internal dipindah lewat router, tanpa memuat ulang seluruh halaman
      const a = t.closest("a");
      const raw = a?.getAttribute("href");
      const href = a && raw ? toLocal(raw, a.textContent ?? "") : null;
      const modified = (e as MouseEvent).ctrlKey || (e as MouseEvent).metaKey || (e as MouseEvent).shiftKey;
      if (href && !a!.target && !modified && !e.defaultPrevented && !a!.closest("[data-denava-action]")) {
        e.preventDefault();
        set(false);
        router.push(href);
        return;
      }
      if (t.closest("[data-denava-action]")) e.preventDefault();
      if (t.closest('[data-denava-action="openmenu"]')) set(true);
      else if (t.closest('[data-denava-action="closemenu"], #openmenu .close-button, #openmenu .close-area, #openmenu a[href]:not([href^="#"])')) set(false);
    };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") set(false); };
    document.addEventListener("click", click);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("click", click); document.removeEventListener("keydown", key); set(false); };
  }, [router]);
  return <><Shell part="nav" /><Shell part="menu" /></>;
}
