import Image from "next/image";
import data from "@/lib/data/market.json";
export default function Lapak() {
  return <div className="mx-auto max-w-6xl space-y-4 p-4"><h1 className="text-2xl font-bold">Lapak desa</h1><div className="grid gap-5 sm:grid-cols-3">{data.map((p, i) => <div key={i}>
    {p.gambar && <Image src={p.gambar} alt={p.nama} width={400} height={400} className="aspect-square w-full rounded object-cover" />}
    <h2 className="mt-2 font-semibold">{p.nama}</h2><p>{p.harga} / {p.satuan}</p><p className="text-sm">{p.deskripsi}</p>
    <a href={p.wa} target="_blank" rel="noopener noreferrer" className="underline">Pesan lewat WhatsApp</a></div>)}</div></div>;
}
