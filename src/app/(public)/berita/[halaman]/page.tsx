import Link from "next/link";
import { notFound } from "next/navigation";
import Pagination, { TOTAL_PAGES } from "@/components/home/Pagination";
import { getArticles, href } from "@/lib/api/articles";

const PER_PAGE = 8;
export const dynamicParams = false;
export function generateStaticParams() {
  return Array.from({ length: TOTAL_PAGES - 1 }, (_, i) => ({ halaman: String(i + 2) }));
}

export default async function Page({ params }: { params: Promise<{ halaman: string }> }) {
  const page = Number((await params).halaman);
  const list = (await getArticles()).slice((page - 1) * PER_PAGE, page * PER_PAGE);
  if (!list.length) notFound();
  return (
    <div className="mx-auto w-full max-w-[1200px] p-3">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((a) => (
          <Link key={a.slug} href={href(a)} className="block">
            {a.gambar && <img src={a.gambar} alt="" loading="lazy" className="aspect-[3/2] w-full rounded-lg object-cover" />}
            <strong className="mt-2 block">{a.judul}</strong>
            <span className="text-[12px] opacity-70">{a.tanggal}-{a.bulan}-{a.tahun}</span>
          </Link>
        ))}
      </div>
      <Pagination current={page} />
    </div>
  );
}
