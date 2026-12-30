import Link from "next/link";
import { notFound } from "next/navigation";
import pages from "@/lib/data/pages.json";
import statistics from "@/lib/data/statistics.json";
import { getArticles, href } from "@/lib/api/articles";
import contoh from "@/lib/data/statistics-contoh.json";
import officials from "@/lib/data/officials.json";
import WaForm, { type Field } from "@/components/layanan/WaForm";
import { sederhana } from "@/lib/sederhana";
import s from "./Isi.module.css";
import TerritoryView from "@/components/maps/TerritoryView";

const html = pages as Record<string, string>;
const stats = statistics as Record<string, string[][]>;
const TITLES: Record<string, string> = {
  "profil-wilayah": "Profil Wilayah Desa", sejarah: "Sejarah Desa", "visi-misi": "Visi dan Misi", pemerintah: "Pemerintah Desa",
  "data-wilayah": "Data Wilayah Administratif", "data-statistik/pendidikan-dalam-kk": "Data Pendidikan dalam KK",
  "data-statistik/pendidikan-sedang-ditempuh": "Data Pendidikan Ditempuh", "data-statistik/pekerjaan": "Data Pekerjaan",
  "data-statistik/rentang-umur": "Data Usia", "data-statistik/agama": "Data Agama", "data-statistik/jenis-kelamin": "Data Jenis Kelamin",
  "data-statistik/warga-negara": "Data Warga Negara", "data-perkembangan": "Perkembangan Penduduk", "status-idm": "Status IDM",
  "status-sdgs": "Status SDGs", "indeks-desa": "Indeks Desa", "layanan-mandiri": "Layanan Mandiri", peta: "Peta",
  arsip: "Generate Artikel", galeri: "Galeri", "jdih-kalteng": "JDIH Provinsi Kalimantan Tengah", "cari-penduduk": "Pencarian Penduduk",
  "data-kelompok-rentan": "Kelompok Rentan", "data-laporan-bulanan": "Laporan Bulanan", "infografis-apbdes": "Infografis APBDes",
  kehadiran: "Rekam Kehadiran", "potensi-desa": "Potensi Desa", bantuan: "Program Bantuan", dpt: "Daftar Pemilih Tetap",
};
const FORMS: Record<string, Field[]> = {
  "layanan-mandiri": [
    { name: "nama", label: "Nama lengkap" }, { name: "dusun", label: "Dusun / RT / RW" },
    { name: "surat", label: "Jenis layanan", options: ["Surat Keterangan Domisili", "Surat Keterangan Usaha", "Surat Keterangan Tidak Mampu", "Pengantar KTP/KK", "Surat Pengantar SKCK", "Lainnya"] },
    { name: "perlu", label: "Keperluan", long: true },
  ],
  "cari-penduduk": [
    { name: "pemohon", label: "Nama pemohon" }, { name: "dicari", label: "Nama warga yang ditanyakan" },
    { name: "alasan", label: "Alasan pencarian", long: true },
  ],
  kehadiran: [
    { name: "nama", label: "Nama aparatur", options: officials.flatMap((g) => g.anggota.map((p) => p.nama)) },
    { name: "jenis", label: "Jenis", options: ["Masuk", "Pulang", "Izin", "Sakit", "Dinas Luar"] },
    { name: "catatan", label: "Catatan" },
  ],
};
const VISI = `<h2><b>Visi</b></h2><p>Terwujudnya desa yang maju, mandiri, dan sejahtera melalui pemerintahan yang jujur, terbuka, dan melayani.</p>
<h2><b>Misi</b></h2><ol style="list-style:decimal;padding-left:20px"><li>Meningkatkan pelayanan publik yang cepat dan transparan.</li><li>Membangun jalan, drainase, dan sarana dasar secara merata.</li><li>Memberdayakan UMKM, petani, dan pemuda desa.</li><li>Meningkatkan mutu pendidikan dan kesehatan warga.</li><li>Menjaga kerukunan, keamanan, dan kelestarian lingkungan.</li></ol>`;
const Note = ({ children }: { children: React.ReactNode }) => <p className="rounded-lg border border-amber-500 p-2 text-center text-[13px]">{children}</p>;

export const dynamicParams = false;
export function generateStaticParams() { return Object.keys(TITLES).map((k) => ({ halaman: k.split("/") })); }
export async function generateMetadata({ params }: { params: Promise<{ halaman: string[] }> }) {
  return { title: TITLES[(await params).halaman.join("/")] };
}

export default async function Page({ params }: { params: Promise<{ halaman: string[] }> }) {
  const key = (await params).halaman.join("/");
  if (!TITLES[key]) notFound();
  let body: React.ReactNode;

  if (FORMS[key]) {
    body = <WaForm key={key} title={TITLES[key]} fields={FORMS[key]} />;
  } else if (key.startsWith("data-statistik/")) {
    const name = key.split("/")[1];
    const rows = stats[name] ?? (contoh as Record<string, string[][]>)[name];
    body = <>
      {!stats[name] && <Note><b>DATA CONTOH</b>, bukan data resmi desa.</Note>}
      <div className="overflow-x-auto"><table className="w-full text-[14px]"><tbody>{rows.map((r, i) => <tr key={i} className={`border-b ${i ? "" : "font-bold"}`}>
        {r.map((v, j) => <td key={j} className="p-2">{v}{j === 2 && i > 0 && <span className="mt-1 block h-1.5 rounded bg-(--brand)" style={{ width: v }} />}</td>)}
      </tr>)}</tbody></table></div>
    </>;
  } else if (key === "visi-misi" && !html[key]) {
    body = <><Note><b>DRAF CONTOH</b>, belum disahkan pemerintah desa.</Note><div className="space-y-3" dangerouslySetInnerHTML={{ __html: VISI }} /></>;
  } else if (key === "peta") {
    body = <TerritoryView />;
  } else if (key === "arsip" || key === "galeri") {
    const list = await getArticles();
    body = key === "arsip"
      ? <ul>{list.map((a) => <li key={a.slug} className="border-b py-2"><Link href={href(a)}>{a.tanggal}-{a.bulan}-{a.tahun} · {a.judul}</Link></li>)}</ul>
      : <div className="grid grid-cols-2 gap-2 md:grid-cols-4">{list.filter((a) => a.gambar).map((a) => <Link key={a.slug} href={href(a)}><img src={a.gambar!} alt={a.judul} loading="lazy" className="aspect-square w-full rounded-lg object-cover" /></Link>)}</div>;
  } else {
    body = html[key] ? <div className={s.isi} dangerouslySetInnerHTML={{ __html: sederhana(html[key]) }} /> : <p>Isi halaman belum diisi.</p>;
  }

  return <div className="mx-auto w-full max-w-[1200px] space-y-3 p-3"><h1 className="text-center text-[20px] font-bold">{TITLES[key]}</h1>{body}</div>;
}
