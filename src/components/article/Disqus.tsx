"use client";
import { useEffect } from "react";

type Win = Window & { DISQUS?: { reset(o: object): void }; disqus_config?: (this: { page: { identifier: string; url: string } }) => void };

export default function Disqus({ id }: { id: string }) {
  const name = process.env.NEXT_PUBLIC_DISQUS_SHORTNAME;
  useEffect(() => {
    if (!name) return;
    const w = window as Win;
    const config = function (this: { page: { identifier: string; url: string } }) {
      this.page.identifier = id;
      this.page.url = location.origin + id;
    };
    if (w.DISQUS) { w.DISQUS.reset({ reload: true, config }); return; }
    w.disqus_config = config;
    if (document.getElementById("disqus-js")) return;
    const script = document.createElement("script");
    script.id = "disqus-js";
    script.src = `https://${name}.disqus.com/embed.js`;
    script.setAttribute("data-timestamp", String(Date.now()));
    document.body.appendChild(script);
  }, [id, name]);
  return name ? <div id="disqus_thread" /> : <p>Komentar belum aktif.</p>;
}
