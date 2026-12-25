"use client";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import groups from "@/lib/data/officials.json";

type Person = (typeof groups)[number]["anggota"][number];

export default function AparaturSection() {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<Person | null>(null);

  useEffect(() => {
    if (!zoom) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setZoom(null);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [zoom]);

  return (
    <section aria-label="Aparatur desa" className="w-full bg-gradient-to-r from-[#c5306f] to-[#004080] py-4">
      <div className="flex flex-wrap justify-center gap-2 px-2">
        {groups.map((g, i) => (
          <button key={g.judul} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
            className={`flex items-center gap-2 rounded-md border border-white/50 px-3 py-1.5 text-[11px] font-semibold md:text-[13px] ${i === active ? "bg-white text-[#c5306f]" : "bg-white/10 text-white"}`}>
            {g.judul}
            <span className={`rounded-full px-1.5 text-[10px] ${i === active ? "bg-[#c5306f] text-white" : "bg-white text-[#004080]"}`}>{g.anggota.length}</span>
          </button>
        ))}
      </div>
      {/* key: slider dibuat ulang saat tab diganti */}
      <Slides key={active} people={groups[active].anggota} paused={!!zoom} onZoom={setZoom} />
      {zoom && (
        <div role="dialog" aria-modal="true" aria-label={zoom.nama} onClick={() => setZoom(null)}
          className="fixed inset-0 z-[2000] flex flex-col items-center justify-center gap-3 bg-black/85 p-4 text-center text-white">
          <button type="button" autoFocus aria-label="Tutup" className="absolute right-4 top-4 text-3xl">×</button>
          <img src={zoom.foto} alt={zoom.nama} className="max-h-[75vh] w-[min(92vw,480px)] rounded-lg object-contain" />
          <p><strong className="block text-[18px]">{zoom.nama}</strong>{zoom.jabatan}</p>
        </div>
      )}
    </section>
  );
}

function Slides({ people, paused, onZoom }: { people: Person[]; paused: boolean; onZoom: (p: Person) => void }) {
  // diulang agar putaran tanpa ujung tetap mulus di layar lebar
  const items = Array.from({ length: Math.ceil(12 / people.length) }, () => people).flat();
  const [ref, api] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const onSelect = () => setSelected(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => { api.off("select", onSelect); };
  }, [api]);

  // putar otomatis hanya di desktop, berhenti saat kursor di atas foto atau foto diperbesar
  const [hover, setHover] = useState(false);
  useEffect(() => {
    if (!api || paused || hover || !matchMedia("(min-width: 768px)").matches) return;
    const timer = setInterval(() => api.scrollNext(), 3000);
    return () => clearInterval(timer);
  }, [api, paused, hover]);

  return (
    <div ref={ref} className="mt-4 overflow-hidden" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="flex items-center">
        {items.map((p, i) => (
          <div key={i} className="min-w-0 flex-[0_0_34%] px-1 sm:flex-[0_0_26%] lg:flex-[0_0_18%]">
            <button type="button" onClick={() => onZoom(p)} aria-label={`Perbesar foto ${p.nama}`}
              className={`relative block w-full border border-white/60 transition-transform duration-300 ${i === selected ? "scale-100" : "scale-[0.9] p-1"}`}>
              <img src={p.foto} alt="" className="aspect-[3/4] w-full object-cover" />
              <span className="absolute inset-x-1 bottom-1 flex flex-col items-center bg-black/55 p-1 text-white">
                <span className="text-[11px]">{p.jabatan}</span>
                <span className="text-[12px] font-bold">{p.nama}</span>
                {p.status && <span className="mt-1 rounded bg-red-700 px-2 text-[10px]">{p.status}</span>}
              </span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
