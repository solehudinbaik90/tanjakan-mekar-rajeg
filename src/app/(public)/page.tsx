import Link from "next/link";
import Image from "next/image";
import HeroSlider from "@/components/home/HeroSlider";
import PrayerSchedule from "@/components/home/PrayerSchedule";
import { getArticles, href } from "@/lib/api/articles";
export default async function Home() {
  const all = await getArticles();
  const slides = all.filter((a) => a.gambar).slice(0, 5).map((a) => ({ url: href(a), judul: a.judul, gambar: a.gambar! }));
  return (<>
    <HeroSlider slides={slides} />
    <PrayerSchedule />
    <section><h2 className="mb-3 text-xl font-bold">Artikel terkini</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{all.slice(0, 8).map((a) => <Link key={a.slug} href={href(a)}>
        {a.gambar && <Image src={a.gambar} alt="" width={400} height={260} className="aspect-[3/2] w-full rounded object-cover" />}
        <h3 className="mt-2 font-semibold">{a.judul}</h3><p className="text-sm opacity-70">{a.tanggal}-{a.bulan}-{a.tahun}</p></Link>)}</div>
    </section>
  </>);
}
