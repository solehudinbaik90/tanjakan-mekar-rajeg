"use client";
import { useState } from "react";
import Link from "next/link";
import { ShoppingBasket } from "lucide-react";
import products from "@/lib/data/market.json";
import s from "./Cards.module.css";

export default function MarketSection() {
  const [detail, setDetail] = useState<(typeof products)[number] | null>(null);
  return (
    <section className={s.box} aria-label="Lapak desa">
      <div className={s.head}>
        <span className={s.icon}><ShoppingBasket /></span>
        <div><h2 className={s.title}>Lapak Desa</h2><p className={s.sub}>Produk warga desa yang dipilih untuk halaman utama.</p></div>
        <Link href="/lapak" className={s.more}>Buka Lapak ›</Link>
      </div>
      <div className={s.grid}>
        {products.slice(0, 4).map((p, i) => (
          <article key={i} className={s.card}>
            {p.gambar ? <img src={p.gambar} alt={p.nama} loading="lazy" className={s.photo} /> : <div className={s.photo}>Foto belum tersedia</div>}
            <div className={s.body}><strong className={s.name}>{p.nama}</strong><span className={s.price}>{p.harga}</span><p className={s.sub}>{p.penjual}</p></div>
            <div className={s.actions}>
              <button type="button" className={s.btn} onClick={() => setDetail(p)}>Detail</button>
              <a className={`${s.btn} ${s.chat}`} href={p.wa} target="_blank" rel="noopener noreferrer">Chat</a>
              {p.peta ? <a className={s.btn} href={p.peta} target="_blank" rel="noopener noreferrer">Peta</a> : <span className={`${s.btn} ${s.off}`}>Peta</span>}
            </div>
          </article>
        ))}
      </div>
      {detail && (
        <div className={s.detail} role="dialog" aria-modal="true" aria-label={detail.nama} onClick={() => setDetail(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <strong>{detail.nama}</strong><p>{detail.harga} / {detail.satuan}</p><p>{detail.deskripsi}</p>
            <button type="button" autoFocus className={s.btn} onClick={() => setDetail(null)}>Tutup</button>
          </div>
        </div>
      )}
    </section>
  );
}
