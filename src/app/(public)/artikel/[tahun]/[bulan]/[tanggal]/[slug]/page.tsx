import Image from "next/image";
import { notFound } from "next/navigation";
import { getArticles } from "@/lib/api/articles";
export async function generateStaticParams() { return (await getArticles()).map(({ tahun, bulan, tanggal, slug }) => ({ tahun, bulan, tanggal, slug })); }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = (await getArticles()).find((x) => x.slug === slug);
  if (!a) notFound();
  return <article className="mx-auto max-w-2xl space-y-4 px-5 py-4"><h1 className="text-3xl font-bold">{a.judul}</h1>
    {a.gambar && <Image src={a.gambar} alt="" width={800} height={520} className="h-auto w-full rounded" />}
    {a.isi.map((p, i) => <p key={i} className="leading-relaxed">{p}</p>)}</article>;
}
