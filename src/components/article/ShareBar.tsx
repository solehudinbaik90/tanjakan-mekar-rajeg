"use client";
import { useEffect, useState } from "react";
import { Mail, MessageCircle, Printer, Send } from "lucide-react";
import s from "./Detail.module.css";

export default function ShareBar({ title, big = false }: { title: string; big?: boolean }) {
  const [url, setUrl] = useState("");
  useEffect(() => setUrl(location.href), []);
  const u = encodeURIComponent(url), t = encodeURIComponent(title);
  const links = [
    ["Facebook", "#3b5998", `https://www.facebook.com/sharer/sharer.php?u=${u}`, <b key="f">f</b>],
    ["X", "#000", `https://twitter.com/intent/tweet?url=${u}&text=${t}`, <b key="x">X</b>],
    ["WhatsApp", "#12c47a", `https://wa.me/?text=${t}%20${u}`, <MessageCircle key="w" size={14} />],
    ["Telegram", "#1b8ad3", `https://t.me/share/url?url=${u}&text=${t}`, <Send key="t" size={14} />],
    ["Email", "#d5365c", `mailto:?subject=${t}&body=${u}`, <Mail key="m" size={14} />],
  ] as const;
  return (
    <div className={`${s.share} ${big ? s.big : ""}`}>
      {links.map(([name, color, href, icon]) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Bagikan ke ${name}`} style={{ background: color, color: "#fff" }}>{icon}</a>)}
      <button type="button" aria-label="Cetak" onClick={() => print()} style={{ background: "#dd8500" }}><Printer size={14} /></button>
    </div>
  );
}
