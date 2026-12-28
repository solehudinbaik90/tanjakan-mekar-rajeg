import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Heart, Maximize2, Newspaper, User } from "lucide-react";
import ShareBar from "@/components/article/ShareBar";
import Disqus from "@/components/article/Disqus";
import s from "@/components/article/Detail.module.css";
import { getArticles, href } from "@/lib/api/articles";
import metaData from "@/lib/data/article-meta.json";
import categories from "@/lib/data/categories.json";

const meta = metaData as Record<string, { kategori: string; waktu: string; dibaca: string; penulis: string }>;

export async function generateStaticParams() {
  return (await getArticles()).map(({ tahun, bulan, tanggal, slug }) => ({ tahun, bulan, tanggal, slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = (await getArticles()).find((x) => x.slug === slug);
  if (!a) notFound();
  const m = meta[slug];
  const category = categories.find((c) => c.nama === m?.kategori);
  return (
    <article className={s.wrap}>
      <div className={s.bar}>{m?.kategori || "Berita"}</div>
      <div className={s.card}>
        <h1>{a.judul}</h1>
        <div className={s.meta}>
          {category && <Link href={`/artikel/kategori/${category.slug}`} className={s.cat}>{category.nama}</Link>}
          <p><Calendar size={13} />{m?.waktu || `${a.tanggal}-${a.bulan}-${a.tahun}`}</p>
          {m?.dibaca && <p><Heart size={13} />{m.dibaca}</p>}
          {m?.penulis && <p><User size={13} />{m.penulis}</p>}
          <ShareBar title={a.judul} />
        </div>
        {a.gambar && <figure className={s.figure}><img src={a.gambar} alt={a.judul} />
          <a href={a.gambar} target="_blank" rel="noopener noreferrer" aria-label="Perbesar foto"><Maximize2 size={16} /></a></figure>}
        <div className={s.text}>{a.isi.map((p, i) => <p key={i}>{p}</p>)}</div>
        <ShareBar title={a.judul} big />
        <section className={s.comments}><h2>BERI KOMENTAR</h2><Disqus key={slug} id={href(a)} /></section>
      </div>
    </article>
  );
}
