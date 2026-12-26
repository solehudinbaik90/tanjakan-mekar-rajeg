"use client";
import { useState } from "react";
import Link from "next/link";
import { HardHat } from "lucide-react";
import items from "@/lib/data/development.json";
import s from "./Cards.module.css";

const rupiah = (n: number) => `Rp ${n.toLocaleString("id-ID")}`;

export default function DevelopmentSection() {
  const [detail, setDetail] = useState<(typeof items)[number] | null>(null);
  return (
    <section className={s.box} aria-label="Pembangunan desa">
      <div className={s.head}>
        <span className={s.icon}><HardHat /></span>
        <div><h2 className={s.title}>Pembangunan Desa</h2><p className={s.sub}>Kegiatan pembangunan terbaru beserta anggaran dan lokasinya.</p></div>
        <Link href="/pembangunan" className={s.more}>Pembangunan ›</Link>
      </div>
      <div className={`${s.grid} ${s.pair}`}>
        {items.map((d) => (
          <article key={d.judul + d.tahun} className={s.card}>
            {d.foto ? <img src={d.foto} alt={d.judul} loading="lazy" className={s.photo} /> : <div className={s.photo}>Foto belum tersedia</div>}
            <div className={s.body}><strong className={s.name}>{d.judul}</strong><span className={s.price}>{rupiah(d.anggaran)}</span><p className={s.sub}>Tahun {d.tahun} · {d.volume} · {d.lokasi || "Lokasi belum dicantumkan"}</p></div>
            <div className={s.actions}>
              <button type="button" className={s.btn} onClick={() => setDetail(d)}>Detail</button>
              {d.peta ? <a className={s.btn} href={d.peta} target="_blank" rel="noopener noreferrer">Peta</a> : <span className={`${s.btn} ${s.off}`}>Peta</span>}
            </div>
          </article>
        ))}
      </div>
      {detail && (
        <div className={s.detail} role="dialog" aria-modal="true" aria-label={detail.judul} onClick={() => setDetail(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <strong>{detail.judul}</strong><p>Anggaran: {rupiah(detail.anggaran)}</p><p>Tahun {detail.tahun}, volume {detail.volume}</p>
            <button type="button" autoFocus className={s.btn} onClick={() => setDetail(null)}>Tutup</button>
          </div>
        </div>
      )}
    </section>
  );
}
