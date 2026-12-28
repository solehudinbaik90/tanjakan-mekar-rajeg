import { notFound } from "next/navigation";
import ArticleModal from "@/components/home/ArticleModal";
import CategoryPopup from "@/components/home/CategoryPopup";
import { getArticles } from "@/lib/api/articles";
import { beritaHtml } from "@/lib/utils-berita";
import metaData from "@/lib/data/article-meta.json";
import categories from "@/lib/data/categories.json";

const meta = metaData as Record<string, { kategori: string }>;

export function generateStaticParams() { return categories.map(({ slug }) => ({ slug })); }

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();
  const list = (await getArticles()).filter((a) => meta[a.slug]?.kategori === category.nama).slice(0, 24);
  const html = list.length ? beritaHtml(list) : null;
  return (
    <>
      <h1 className="p-3 text-center text-[18px] font-bold">Kategori: {category.nama}</h1>
      {html ? <div key={slug} dangerouslySetInnerHTML={{ __html: html }} /> : <p className="p-6 text-center">Belum ada artikel di kategori ini.</p>}
      <ArticleModal />
      <CategoryPopup />
    </>
  );
}
