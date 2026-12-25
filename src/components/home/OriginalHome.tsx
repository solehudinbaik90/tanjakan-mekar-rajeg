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
    // aktifkan gaya buka/tutup bawaan tema; keduanya awalnya tertutup
    root.querySelector(".denava-adaptive-home")?.classList.add("dnv-quick-ready");
    root.querySelector(".denava-shalat-modern")?.classList.add("dnv-shalat-toggle-ready");
    // slider utama: panah + putar otomatis tiap 5 detik
    const slides = Array.from(root.querySelectorAll<HTMLElement>("section.slideshow .slide"));
    let index = 0;
    let timer: ReturnType<typeof setInterval> | undefined;
    const show = (next: number) => {
      if (!slides.length) return;
      index = (next + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === index));
      slides[index].classList.add("is-loaded");
      slides[index].querySelectorAll("img").forEach((img) => {
        const lazy = Array.from(img.attributes).find((at) => /^data-(?!.*fallback).*src$/.test(at.name));
        if (lazy && img.getAttribute("src") !== lazy.value) img.src = lazy.value;
      });
    };
    const play = () => { clearInterval(timer); timer = setInterval(() => show(index + 1), 5000); };
    const arrows = (e: Event) => {
      const arrow = (e.target as HTMLElement).closest("section.slideshow .arrow");
      if (!arrow) return;
      e.preventDefault();
      show(index + (arrow.classList.contains("prev") ? -1 : 1));
      play();
    };
    root.addEventListener("click", arrows);
    play();
    fetch("/api/shalat").then((r) => r.json()).then((t) => {
      if (t.error) return;
      for (const [name, key] of Object.entries(KEYS)) {
        const el = root.querySelector(`[data-name="${name}"]`);
        if (el && t[key]) el.textContent = t[key];
      }
      const date = root.querySelector('[data-name="tanggal"]');
      if (date) date.textContent = new Intl.DateTimeFormat("id-ID", { dateStyle: "full", timeZone: "Asia/Pontianak" }).format(new Date());
    }).catch(() => {});
    return () => { root.removeEventListener("click", click); clearInterval(timer); root.removeEventListener("click", arrows); };
  }, []);
  return <div ref={ref} dangerouslySetInnerHTML={markup} />;
}
