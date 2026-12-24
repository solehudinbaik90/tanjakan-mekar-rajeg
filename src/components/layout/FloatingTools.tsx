"use client";
import { useEffect } from "react";
import { ArrowUp, Moon, Palette, Type } from "lucide-react";
export default function FloatingTools() {
  useEffect(() => { try { if (localStorage.getItem("darkmode")) document.body.classList.add("darkmode"); } catch {} }, []);
  const root = () => document.documentElement;
  const tools = [
    ["Mode gelap", Moon, () => { const on = document.body.classList.toggle("darkmode"); try { localStorage.setItem("darkmode", on ? "1" : ""); } catch {} }],
    ["Ganti warna tema", Palette, () => { const t = ["tourism", "classic", "gogreen"]; root().dataset.denavaColor = t[(t.indexOf(root().dataset.denavaColor ?? "tourism") + 1) % 3]; }],
    ["Perbesar teks", Type, () => { root().style.fontSize = root().style.fontSize ? "" : "118%"; }],
    ["Ke atas", ArrowUp, () => scrollTo({ top: 0, behavior: "smooth" })],
  ] as const;
  return <div className="fixed bottom-4 right-4 z-[1000] flex flex-col gap-2">{tools.map(([label, Icon, run]) => <button key={label} aria-label={label} onClick={run} className="rounded-full bg-(--brand) p-3 text-white shadow"><Icon size={18} /></button>)}</div>;
}
