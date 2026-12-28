import { parse, type HTMLElement } from "node-html-parser";
import home from "@/lib/data/home.json";
import { href } from "@/lib/api/articles";
import type { Article } from "@/types/article";

// memakai markup "berita" halaman 1 sebagai cetakan, lalu mengisinya dengan artikel lain
export function beritaHtml(articles: Article[]) {
  const section = parse(home.html).querySelector(".articlehome");
  const template = section?.querySelector(".latest-article")?.parentNode as HTMLElement | undefined;
  const wrap = template?.parentNode as HTMLElement | undefined;
  if (!section || !template || !wrap) return null;
  const separator = wrap.childNodes.find((n) => "querySelector" in n && !(n as HTMLElement).querySelector(".latest-article"))?.toString() ?? "";
  const card = template.toString();

  wrap.set_content(articles.map((a) => {
    const el = parse(card);
    const link = href(a);
    const date = new Date(`${a.tahun}-${a.bulan}-${a.tanggal}T00:00:00Z`).toLocaleDateString("id-ID", { dateStyle: "long", timeZone: "UTC" });
    const img = el.querySelector(".image-article img");
    if (img) {
      if (a.gambar) { img.setAttribute("src", a.gambar); img.setAttribute("alt", a.judul); img.removeAttribute("data-denava-preview-original"); }
      else img.remove();
    }
    el.querySelector(".latest-date")?.set_content(date);
    el.querySelector("h2")?.set_content(a.judul.replace(/&/g, "&amp;").replace(/</g, "&lt;"));
    el.querySelectorAll("a").forEach((x) => {
      x.setAttribute("href", x.querySelector(".image-zoom") ? a.gambar ?? link : link);
      ["data-fancybox", "data-denava-article-modal", "aria-haspopup", "aria-controls", "role"].forEach((n) => x.removeAttribute(n));
      if (x.querySelector(".image-zoom")) x.setAttribute("target", "_blank");
    });
    el.querySelector(".denava-article-read")?.setAttribute("data-ringkasan", a.isi.join(" ").slice(0, 320).replace(/"/g, "'"));
    return el.toString();
  }).join(separator));
  return section.toString();
}
