"use client";
import { useState } from "react";
import { Scale, Activity, TrendingUp, Ruler, CalendarPlus, Syringe, Droplet, FlaskConical, Bone, HeartPulse, ShieldPlus, Flame } from "lucide-react";
const ICONS = [Scale, Activity, TrendingUp, Ruler, CalendarPlus, Syringe, Droplet, FlaskConical, Bone, HeartPulse, ShieldPlus, Flame];
const ITEMS = [["Cek IMT","Berat dan tinggi badan"],["Cek Tensi","Tekanan darah"],["Stunting & Gizi","Pertumbuhan balita"],["Cek Obesitas Sentral","Lingkar perut"],["Kehamilan & HPL","Perkiraan persalinan"],["Imunisasi","Jadwal menurut usia"],["Gula Darah","Hasil glukosa plasma"],["Kolesterol","Kolesterol total"],["Asam Urat","Rentang laboratorium"],["Cek Anemia","Kadar hemoglobin"],["Risiko Diabetes","Skor FINDRISC"],["Kebutuhan Kalori","Energi harian"]];

export default function HealthSection() {
  const [open, setOpen] = useState("");
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  let result = "";
  if (open === "Cek IMT" && +a > 0 && +b > 0) {
    const imt = +a / (+b / 100) ** 2;
    // batas kategori Kemenkes RI untuk dewasa
    result = `IMT ${imt.toFixed(1)}: ${imt < 18.5 ? "kurus" : imt <= 25 ? "normal" : imt <= 27 ? "gemuk ringan" : "obesitas"}`;
  }
  if (open === "Kehamilan & HPL" && a) {
    const d = new Date(a);
    d.setDate(d.getDate() + 280);
    result = `Perkiraan lahir: ${d.toLocaleDateString("id-ID", { dateStyle: "long" })}`;
  }
  const input = "w-full rounded border p-2";
  return (
    <section className="mx-auto w-full max-w-[1200px] p-3">
      <h2 className="rounded-t-lg bg-gradient-to-r from-[#c5306f] to-[#004080] p-2 text-center text-[18px]! font-bold text-white!">DESA SEHAT</h2>
      <div className="grid grid-cols-2 gap-2 rounded-b-lg border bg-slate-50 p-2 sm:grid-cols-3 lg:grid-cols-4">
        {ITEMS.map(([t, d], i) => { const Icon = ICONS[i]; return (
          <button key={t} type="button" onClick={() => { setOpen(t); setA(""); setB(""); }} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white p-2 text-left">
            <span className="rounded-lg bg-pink-50 p-2 text-[#c5306f]"><Icon size={20} /></span>
            <span className="min-w-0"><strong className="block text-[13px] text-slate-800!">{t}</strong><span className="text-[11px] text-slate-500!">{d}</span></span>
          </button>); })}
      </div>
      {open && <div role="region" aria-label={open} className="mt-2 space-y-2 rounded-lg border bg-white p-3 text-slate-800">
        <div className="flex justify-between"><strong>{open}</strong><button type="button" onClick={() => setOpen("")}>Tutup</button></div>
        {open === "Cek IMT" ? <><input className={input} type="number" placeholder="Berat (kg)" value={a} onChange={(e) => setA(e.target.value)} /><input className={input} type="number" placeholder="Tinggi (cm)" value={b} onChange={(e) => setB(e.target.value)} /></>
          : open === "Kehamilan & HPL" ? <label className="block">Hari pertama haid terakhir<input className={input} type="date" value={a} onChange={(e) => setA(e.target.value)} /></label>
          : <p>Kalkulator ini belum tersedia.</p>}
        {result && <p className="font-bold">{result}</p>}
        <p className="text-[11px] opacity-70">Hanya perkiraan, bukan diagnosis. Konsultasikan ke bidan atau puskesmas.</p>
      </div>}
    </section>
  );
}
