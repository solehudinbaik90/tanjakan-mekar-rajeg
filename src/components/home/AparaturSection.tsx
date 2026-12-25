"use client";
import { useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import groups from "@/lib/data/officials.json";
export default function AparaturSection() {
  const [active, setActive] = useState(0);
  return (
    <section aria-label="Aparatur desa" className="mx-auto max-w-6xl space-y-3 p-4">
      <div className="flex flex-wrap justify-center gap-2">
        {groups.map((g, i) => (
          <button key={g.judul} type="button" aria-pressed={i === active} onClick={() => setActive(i)}
            className={`rounded-full border border-(--brand) px-3 py-1 text-sm ${i === active ? "bg-(--brand) text-white" : ""}`}>{g.judul}</button>
        ))}
      </div>
      {/* key membuat slider dimulai ulang saat grup diganti */}
      <Slides key={active} index={active} />
    </section>
  );
}
function Slides({ index }: { index: number }) {
  const [ref] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps" });
  return (
    <div ref={ref} className="overflow-hidden"><div className="flex">
      {groups[index].anggota.map((p) => (
        <figure key={p.nama} className="m-0 min-w-0 flex-[0_0_42%] px-1 sm:flex-[0_0_28%] lg:flex-[0_0_20%]">
          <div className="relative overflow-hidden rounded-lg bg-gradient-to-b from-[#c5306f] to-[#004080]">
            <img src={p.foto} alt={p.nama} loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-black/65 p-2 text-center text-white">
              <span className="block text-xs">{p.jabatan}</span>
              <strong className="block text-sm">{p.nama}</strong>
              {p.status && <span className="mt-1 inline-block rounded bg-red-700 px-2 text-xs">{p.status}</span>}
            </figcaption>
          </div>
        </figure>
      ))}
    </div></div>
  );
}
