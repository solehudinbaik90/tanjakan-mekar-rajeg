import type { Metadata } from "next";
import village from "@/lib/data/village.json";
export const metadata: Metadata = { title: "Jadwal Shalat Bulanan" };
export const dynamic = "force-dynamic";
const COLS = [["Imsak", "Imsak"], ["Subuh", "Fajr"], ["Terbit", "Sunrise"], ["Dzuhur", "Dhuhr"], ["Ashar", "Asr"], ["Maghrib", "Maghrib"], ["Isya", "Isha"]] as const;
type Day = { date: { gregorian: { day: string } }; timings: Record<string, string> };
async function getMonth(year: number, month: number): Promise<Day[] | null> {
  const base = (process.env.SHALAT_API_URL ?? "https://api.aladhan.com/v1/timings").replace(/timings\/?$/, "calendar");
  try {
    const res = await fetch(`${base}/${year}/${month}?latitude=${village.lat}&longitude=${village.lng}&method=20`, { next: { revalidate: 86400 } });
    return res.ok ? (await res.json()).data : null;
  } catch { return null; }
}
export default async function Page() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Pontianak" }));
  const days = await getMonth(now.getFullYear(), now.getMonth() + 1);
  const title = new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(now);
  return <div className="mx-auto max-w-4xl space-y-4 p-4">
    <h1 className="text-2xl font-bold">Jadwal shalat {title}</h1>
    <p>Kab. Kotawaringin Barat (WIB)</p>
    {!days ? <p>Jadwal gagal dimuat. Muat ulang halaman.</p> : <div className="overflow-x-auto"><table className="w-full text-center text-sm">
      <thead><tr className="bg-(--brand) text-white"><th className="p-2">Tgl</th>{COLS.map(([n]) => <th key={n} className="p-2">{n}</th>)}</tr></thead>
      <tbody>{days.map((d) => <tr key={d.date.gregorian.day} className={`border-b ${Number(d.date.gregorian.day) === now.getDate() ? "font-bold" : ""}`}>
        <td className="p-2">{Number(d.date.gregorian.day)}</td>{COLS.map(([n, k]) => <td key={n} className="p-2">{d.timings[k]?.slice(0, 5)}</td>)}</tr>)}</tbody>
    </table></div>}
  </div>;
}
