"use client";
import useEmblaCarousel from "embla-carousel-react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
export default function HeroSlider({ slides }: { slides: { url: string; judul: string; gambar: string }[] }) {
  const [ref, api] = useEmblaCarousel({ loop: true });
  return (<section aria-label="Berita utama">
    <div ref={ref} className="overflow-hidden rounded-lg"><div className="flex">{slides.map((s) =>
      <Link key={s.url} href={s.url} className="relative h-72 min-w-0 flex-[0_0_100%] md:h-96">
        <Image src={s.gambar} alt="" fill sizes="(max-width:1152px) 100vw, 1152px" className="object-cover" />
        <span className="absolute inset-x-0 bottom-0 bg-black/70 p-4 text-white">{s.judul}</span>
      </Link>)}</div></div>
    <div className="mt-2 flex justify-end gap-2"><button aria-label="Sebelumnya" onClick={() => api?.scrollPrev()}><ChevronLeft /></button><button aria-label="Berikutnya" onClick={() => api?.scrollNext()}><ChevronRight /></button></div>
  </section>);
}
