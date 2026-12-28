import { notFound } from "next/navigation";
import { TOTAL_PAGES } from "@/components/home/Pagination";
import HomePagination from "@/components/home/HomePagination";
import { getArticles } from "@/lib/api/articles";
import { beritaHtml } from "@/lib/utils-berita";

const PER_PAGE = 8;
export const dynamicParams = false;
export function generateStaticParams() {
  return Array.from({ length: TOTAL_PAGES - 1 }, (_, i) => ({ halaman: String(i + 2) }));
}

export default async function Page({ params }: { params: Promise<{ halaman: string }> }) {
  const page = Number((await params).halaman);
  const list = (await getArticles()).slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const html = list.length ? beritaHtml(list) : null;
  if (!html) notFound();
  return (
    <>
      <div key={page} dangerouslySetInnerHTML={{ __html: html }} />
      <HomePagination key={`p${page}`} current={page} />
    </>
  );
}
