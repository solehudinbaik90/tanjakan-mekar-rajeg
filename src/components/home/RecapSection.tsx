"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import village from "@/lib/data/village.json";
import comments from "@/lib/data/comments.json";

type Item = { url: string; judul: string };
type Weather = { time: string[]; temperature_2m_max: number[]; temperature_2m_min: number[]; precipitation_probability_max: number[] };
const list = comments as { nama: string; isi: string }[];

export default function RecapSection({ articles }: { articles: Item[] }) {
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start" });
  const [weather, setWeather] = useState<Weather | null>(null);
  const [failed, setFailed] = useState(false);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${village.lat}&longitude=${village.lng}&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=4`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((j) => setWeather(j.daily))
      .catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    if (!api || hold) return;
    const timer = setInterval(() => api.scrollNext(), 4000);
    return () => clearInterval(timer);
  }, [api, hold]);

  const card = (title: string, body: React.ReactNode) => (
    <div className="min-w-0 flex-[0_0_90%] px-1 md:flex-[0_0_50%]">
      <div className="h-72 overflow-y-auto rounded-lg border">
        <h3 className="sticky top-0 bg-neutral-700 p-2 font-bold text-white">{title}</h3>
        <div className="space-y-2 p-3 text-[13px]">{body}</div>
      </div>
    </div>
  );

  return (
    <section aria-label="Rekap data" className="mx-auto max-w-6xl p-3" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <div ref={ref} className="overflow-hidden"><div className="flex">
        {card("PRAKIRAAN CUACA", weather ? <>{weather.time.map((d, i) => <p key={d} className="flex justify-between gap-2 border-b pb-2"><span>{new Date(d).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short" })}</span><span>{Math.round(weather.temperature_2m_min[i])}–{Math.round(weather.temperature_2m_max[i])}°C, hujan {weather.precipitation_probability_max[i]}%</span></p>)}<p className="opacity-70">Sumber: Open-Meteo</p></> : <p>{failed ? "Cuaca gagal dimuat." : "Memuat cuaca…"}</p>)}
        {card("ARSIP ARTIKEL", articles.map((a) => <Link key={a.url} href={a.url} className="block border-b pb-2">{a.judul}</Link>))}
        {card("KOMENTAR", list.length ? list.map((c, i) => <p key={i}><strong>{c.nama}</strong>: {c.isi}</p>) : <p>Belum ada komentar.</p>)}
      </div></div>
    </section>
  );
}
