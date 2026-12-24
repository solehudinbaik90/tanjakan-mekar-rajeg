import { notFound } from "next/navigation";
import data from "@/lib/data/statistics.json";
const stats = data as Record<string, string[][]>;
export function generateStaticParams() { return Object.keys(stats).map((jenis) => ({ jenis })); }
export default async function Page({ params }: { params: Promise<{ jenis: string }> }) {
  const { jenis } = await params;
  const rows = stats[jenis];
  if (!rows) notFound();
  return <div className="mx-auto max-w-6xl space-y-4 p-4"><h1 className="text-2xl font-bold capitalize">Data {jenis.replaceAll("-", " ")}</h1>
    <div className="overflow-x-auto"><table className="w-full text-sm"><tbody>{rows.map((r, i) => <tr key={i} className="border-b">{r.map((c, j) => <td key={j} className="p-2">{c}</td>)}</tr>)}</tbody></table></div></div>;
}
