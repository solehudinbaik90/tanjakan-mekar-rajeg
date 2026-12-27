import Link from "next/link";
import s from "./Pagination.module.css";

export const TOTAL_PAGES = 4;
const url = (n: number) => (n === 1 ? "/" : `/berita/${n}`);

export default function Pagination({ current }: { current: number }) {
  return (
    <nav aria-label="Navigasi halaman berita" className={s.nav}>
      <p>Halaman {current} dari {TOTAL_PAGES}</p>
      <div className={s.list}>
        <Link href={url(1)} className={s.item}>Awal</Link>
        {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((n) => (
          <Link key={n} href={url(n)} aria-current={n === current ? "page" : undefined} className={`${s.item} ${n === current ? s.active : ""}`}>{n}</Link>
        ))}
        {current < TOTAL_PAGES && <Link href={url(current + 1)} aria-label="Berikutnya" className={s.item}>»</Link>}
        <Link href={url(TOTAL_PAGES)} className={s.item}>Akhir</Link>
      </div>
    </nav>
  );
}
