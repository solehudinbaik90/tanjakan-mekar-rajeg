"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Calendar, Heart, User } from "lucide-react";
import s from "./ArticleModal.module.css";

type Data = { judul: string; waktu: string; dibaca: string; penulis: string; gambar: string; teks: string; url: string };
const text = (el?: Element | null) => el?.textContent?.replace(/\s+/g, " ").trim() ?? "";

// data diambil dari kartu berita, dilengkapi popup asli template bila tersedia (halaman 1)
function read(trigger: HTMLElement): Data | null {
  const card = trigger.closest(".latest-article")?.parentElement;
  if (!card) return null;
  const id = trigger.getAttribute("data-denava-article-modal");
  const source = id ? document.querySelector(`${id} .modal-article-content`) : null;
  const [waktu, dibaca, penulis] = Array.from(source?.querySelectorAll(".article-info p") ?? [], text);
  const rest = source?.cloneNode(true) as Element | undefined;
  rest?.querySelectorAll("h2, a, button, .article-info, .image-small, script").forEach((n) => n.remove());
  const link = card.querySelector("h2")?.closest("a") ?? trigger;
  return {
    judul: text(card.querySelector("h2")),
    waktu: waktu ?? text(card.querySelector(".latest-date")),
    dibaca: dibaca ?? "",
    penulis: penulis ?? "",
    gambar: card.querySelector(".image-article img")?.getAttribute("src") ?? "",
    teks: trigger.getAttribute("data-ringkasan") ?? text(rest),
    url: link.getAttribute("href") ?? "/",
  };
}

export default function ArticleModal() {
  const [data, setData] = useState<Data | null>(null);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      const trigger = (e.target as HTMLElement).closest<HTMLElement>(".denava-article-read");
      const next = trigger && read(trigger);
      if (next) { e.preventDefault(); setData(next); }
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, []);

  useEffect(() => {
    if (!data) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setData(null);
    addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [data]);

  if (!data) return null;
  const meta = [[Calendar, data.waktu], [Heart, data.dibaca], [User, data.penulis]] as const;
  return createPortal(
    <div className={s.back} onClick={() => setData(null)}>
      <div className={s.box} role="dialog" aria-modal="true" aria-label={data.judul} onClick={(e) => e.stopPropagation()}>
        <div className={s.top}>Detail Artikel<button type="button" autoFocus aria-label="Tutup" onClick={() => setData(null)}>×</button></div>
        <div className={s.body}>
          <h2>{data.judul}</h2>
          {meta.map(([Icon, value], i) => value && <div key={i} className={s.meta}><Icon size={14} />{value}</div>)}
          {data.gambar && <img src={data.gambar} alt="" className={s.photo} />}
          <p>{data.teks.length > 300 ? `${data.teks.slice(0, 300)}...` : data.teks}</p>
          <a href={data.url}>→ Selengkapnya</a>
        </div>
      </div>
    </div>,
    document.body,
  );
}
