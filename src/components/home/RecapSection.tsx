"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { MapPin, Archive, MessageCircle, ChevronLeft, ChevronRight, type LucideIcon } from "lucide-react";
import village from "@/lib/data/village.json";
import comments from "@/lib/data/comments.json";

type Item = { url: string; judul: string };
type Weather = { time: string[]; temperature_2m_max: number[]; temperature_2m_min: number[]; precipitation_probability_max: number[] };
const list = comments as { nama: string; isi: string }[];

export default function RecapSection({ articles }: { articles: Item[] }) {
  const [ref, api] = useEmblaCarousel({ loop: true, align: "start", breakpoints: { "(min-width: 768px)": { active: false } } });
  const [weather, setWeather] = useState<Weather | null>(null);
  const [failed, setFailed] = useState(false);
  const [hold, setHold] = useState(false);
  const [offset, setOffset] = useState(0);
  // desktop: tiga tabel tampil sekaligus, panah menggeser urutannya; HP: slider
  const move = (step: number) => {
    if (matchMedia("(min-width: 768px)").matches) setOffset((v) => (v + step + 3) % 3);
    else if (step > 0) api?.scrollNext();
    else api?.scrollPrev();
  };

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

  const card = (index: number, title: string, Icon: LucideIcon, body: React.ReactNode) => (
    <div className="min-w-0 flex-[0_0_92%] self-start px-1 md:flex-[1_1_0]" style={{ order: (index - offset + 3) % 3 }}>
      <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
        <div className="flex items-center gap-2 bg-neutral-700 p-2 text-white">
          <span className="rounded-full bg-[#2f8f7a] p-1.5"><Icon size={16} /></span>
          <h3 className="m-0! flex-1 text-[14px]! font-bold text-white!">{title}</h3>
        </div>
        <div className={`h-[280px] space-y-2 overflow-y-auto p-3 text-[13px] text-slate-800`}>{body}</div>
      </div>
    </div>
  );

  return (
    <section aria-label="Rekap data" className="mx-auto w-full max-w-[1200px] p-3" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <div className="relative">
      <div ref={ref} className="overflow-hidden"><div className="flex">
        {card(0, "PRAKIRAAN CUACA", MapPin, weather ? <>{weather.time.map((d, i) => <p key={d} className="flex justify-between gap-2 border-b pb-2"><span>{new Date(d).toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "short" })}</span><span>{Math.round(weather.temperature_2m_min[i])}–{Math.round(weather.temperature_2m_max[i])}°C, hujan {weather.precipitation_probability_max[i]}%</span></p>)}<p className="opacity-70">Sumber: Open-Meteo</p></> : <p>{failed ? "Cuaca gagal dimuat." : "Memuat cuaca…"}</p>)}
        {card(1, "ARSIP ARTIKEL", Archive, articles.map((a) => <Link key={a.url} href={a.url} className="block border-b pb-2 text-slate-800!">{a.judul}</Link>))}
        {card(2, "KOMENTAR", MessageCircle, list.length ? list.map((c, i) => <p key={i}><strong>{c.nama}</strong>: {c.isi}</p>) : <p>Belum ada komentar.</p>)}
      </div></div>
        <button type="button" aria-label="Sebelumnya" onClick={() => move(-1)} className="absolute left-0 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-white p-1 text-slate-800 shadow"><ChevronLeft size={22} /></button>
        <button type="button" aria-label="Berikutnya" onClick={() => move(1)} className="absolute right-0 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-white p-1 text-slate-800 shadow"><ChevronRight size={22} /></button>
      </div>
    </section>
  );
}
