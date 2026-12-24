"use client";
import { useEffect, useRef } from "react";
import home from "@/lib/data/home.json";
const KEYS: Record<string, string> = { imsak: "Imsak", subuh: "Fajr", terbit: "Sunrise", dhuha: "", dzuhur: "Dhuhr", ashar: "Asr", maghrib: "Maghrib", isya: "Isha" };
const markup = { __html: home.html };
export default function OriginalHome() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = ref.current!;
    const click = (e: Event) => {
      const target = e.target as HTMLElement;
      const shalat = target.closest<HTMLElement>('[aria-controls="jadwalshalat"]');
      if (shalat) {
        e.preventDefault();
        const open = shalat.closest(".denava-shalat-modern")?.classList.toggle("is-open") ?? false;
        shalat.classList.toggle("is-open", open);
        shalat.setAttribute("aria-expanded", String(open));
        return;
      }
      const quick = target.closest<HTMLElement>(".denava-quick-toggle");
      if (quick) {
        e.preventDefault();
        const open = quick.classList.toggle("is-open");
        quick.setAttribute("aria-expanded", String(open));
        root.querySelector("#denava-quick-services")?.classList.toggle("is-open", open);
        return;
      }
      const tab = (e.target as HTMLElement).closest<HTMLElement>("[data-insight-tab]");
      if (!tab) return;
      e.preventDefault();
      root.querySelectorAll("[data-insight-tab]").forEach((t) => t.classList.toggle("active", t === tab));
      root.querySelectorAll<HTMLElement>(".content-insight").forEach((p) => {
        const on = p.id === tab.dataset.insightTab;
        p.classList.toggle("active", on);
        p.style.display = on ? "block" : "none";
      });
    };
    root.addEventListener("click", click);
    // aktifkan gaya buka/tutup bawaan tema; jadwal shalat awalnya terbuka
    root.querySelector(".denava-adaptive-home")?.classList.add("dnv-quick-ready");
    root.querySelector(".denava-shalat-modern")?.classList.add("dnv-shalat-toggle-ready", "is-open");
    const sb = root.querySelector('[aria-controls="jadwalshalat"]');
    sb?.classList.add("is-open");
    sb?.setAttribute("aria-expanded", "true");
    const slider = root.querySelector<HTMLElement>(".sliderstyle .js-flickity");
    const timer = setInterval(() => {
      if (!slider) return;
      const end = slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 5;
      slider.scrollTo({ left: end ? 0 : slider.scrollLeft + slider.clientWidth, behavior: "smooth" });
    }, 5000);
    fetch("/api/shalat").then((r) => r.json()).then((t) => {
      if (t.error) return;
      for (const [name, key] of Object.entries(KEYS)) {
        const el = root.querySelector(`[data-name="${name}"]`);
        if (el && t[key]) el.textContent = t[key];
      }
      const date = root.querySelector('[data-name="tanggal"]');
      if (date) date.textContent = new Intl.DateTimeFormat("id-ID", { dateStyle: "full", timeZone: "Asia/Pontianak" }).format(new Date());
    }).catch(() => {});
    return () => { root.removeEventListener("click", click); clearInterval(timer); };
  }, []);
  return <div ref={ref} dangerouslySetInnerHTML={markup} />;
}
