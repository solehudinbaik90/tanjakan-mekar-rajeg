"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import categories from "@/lib/data/categories.json";
import s from "./CategoryPopup.module.css";

export default function CategoryPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // tangkap klik tombol "Kategori" di kepala kotak berita
    const click = (e: MouseEvent) => {
      let el = e.target as HTMLElement | null;
      if (!el?.closest(".articlehome-inner")) return;
      while (el && !el.classList.contains("articlehome-inner")) {
        if (el.textContent?.trim() === "Kategori") {
          e.preventDefault();
          e.stopPropagation();
          setOpen(true);
          return;
        }
        el = el.parentElement;
      }
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("click", click, true);
    addEventListener("keydown", esc);
    return () => { document.removeEventListener("click", click, true); removeEventListener("keydown", esc); };
  }, []);

  if (!open) return null;
  return createPortal(
    <div className={s.back} onClick={() => setOpen(false)}>
      <div className={s.box} role="dialog" aria-modal="true" aria-label="Kategori artikel" onClick={(e) => e.stopPropagation()}>
        <div className={s.top}><h2>KATEGORI ARTIKEL</h2><button type="button" autoFocus aria-label="Tutup" onClick={() => setOpen(false)}>×</button></div>
        <ul>{categories.map((c) => <li key={c.slug}><Link href={`/artikel/kategori/${c.slug}`} onClick={() => setOpen(false)}>{c.nama}</Link></li>)}</ul>
      </div>
    </div>,
    document.body,
  );
}
