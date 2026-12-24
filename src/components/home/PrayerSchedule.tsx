"use client";
import { useEffect, useState } from "react";
const NAMES = { Fajr: "Subuh", Dhuhr: "Dzuhur", Asr: "Ashar", Maghrib: "Maghrib", Isha: "Isya" };
export default function PrayerSchedule() {
  const [t, setT] = useState<Record<string, string> | null>(null);
  useEffect(() => { fetch("/api/shalat").then((r) => r.json()).then(setT).catch(() => setT({ error: "1" })); }, []);
  return <section><h2 className="mb-3 text-xl font-bold">Jadwal shalat hari ini</h2>
    {t?.error ? <p>Jadwal gagal dimuat. Muat ulang halaman.</p> : <dl className="grid grid-cols-5 gap-2 text-center">{Object.entries(NAMES).map(([k, n]) => <div key={k} className="rounded border border-(--brand) p-2"><dt className="text-sm">{n}</dt><dd className="font-bold">{t?.[k] ?? "…"}</dd></div>)}</dl>}
  </section>;
}
