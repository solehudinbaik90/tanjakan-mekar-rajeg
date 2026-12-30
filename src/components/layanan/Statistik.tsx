import s from "@/app/(public)/[...halaman]/Isi.module.css";

// baris: [kelompok, jumlah, persentase, laki-laki?, perempuan?], baris terakhir TOTAL
export default function Statistik({ rows }: { rows: string[][] }) {
  const data = rows.slice(1).filter((r) => r[0].toUpperCase() !== "TOTAL");
  const total = rows.find((r) => r[0].toUpperCase() === "TOTAL");
  const angka = (v: string) => Number(v).toLocaleString("id-ID");
  return (
    <>
      {total && <div className={s.total}>Total penduduk<b>{angka(total[1])} jiwa</b>{total[3] && <span>Laki-laki {angka(total[3])} · Perempuan {angka(total[4])}</span>}</div>}
      <div className={s.grid}>
        {data.map(([nama, jumlah, persen, l, p]) => (
          <div key={nama} className={s.stat}>
            <div className={s.baris}><b>{nama}</b><b>{angka(jumlah)}</b></div>
            <div className={s.batang}><i style={{ width: persen }} /></div>
            <div className={`${s.baris} ${s.kecil}`}><span>{persen?.replace(".", ",")}</span>{l !== undefined && <span>L {angka(l)} · P {angka(p)}</span>}</div>
          </div>
        ))}
      </div>
    </>
  );
}
