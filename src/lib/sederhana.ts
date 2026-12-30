import { parse, type HTMLElement, type Node } from "node-html-parser";

const KEEP = new Set(["h2", "h3", "h4", "p", "ul", "ol", "li", "table", "thead", "tbody", "tfoot", "tr", "th", "td", "a", "img", "b", "strong", "i", "em", "br", "iframe"]);
const DROP = new Set(["script", "style", "noscript", "svg", "button", "input", "select", "textarea", "label", "nav", "canvas", "template"]);
const ATTRS = ["href", "src", "alt", "colspan", "rowspan"];
const HAS_BLOCK = /<(p|h[2-4]|ul|ol|table|iframe)[\s>]/;

// membuang tata letak & class tema, menyisakan judul, teks, daftar, tabel, gambar, dan tautan
function walk(node: Node): string {
  if (node.nodeType === 3) return node.rawText;
  if (node.nodeType !== 1) return "";
  const el = node as HTMLElement;
  let tag = (el.rawTagName ?? "").toLowerCase();
  if (DROP.has(tag)) return "";
  if (tag === "h1" || tag === "h5" || tag === "h6") tag = tag === "h1" ? "h2" : "h4";
  const inner = el.childNodes.map(walk).join("");

  if (!KEEP.has(tag)) {
    const block = ["div", "section", "article", "header", "figure", "figcaption"].includes(tag);
    if (!block || !inner.trim()) return inner;
    return HAS_BLOCK.test(inner) ? inner : `<p>${inner}</p>`;
  }
  const attrs = ATTRS.map((name) => {
    const value = el.getAttribute(name);
    return value && !/^\s*javascript:/i.test(value) ? ` ${name}="${value.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"` : "";
  }).join("");
  if (tag === "br" || tag === "img") return `<${tag}${attrs}>`;
  if (!inner.trim() && !["td", "th", "iframe"].includes(tag)) return "";
  return `<${tag}${attrs}>${inner}</${tag}>`;
}

export function sederhana(html: string) {
  const doc = parse(parse(html).childNodes.map(walk).join(""));
  // tabel 3 kolom ke atas diberi label per sel agar di HP bisa tampil sebagai kartu
  for (const table of doc.querySelectorAll("table")) {
    const labels = table.querySelectorAll("thead th").map((th) => th.text.trim());
    if (labels.length < 3) continue;
    table.setAttribute("class", "kartu");
    for (const row of table.querySelectorAll("tbody tr"))
      row.querySelectorAll("td").forEach((td, i) => td.setAttribute("data-label", labels[i] ?? ""));
  }
  const out = doc.toString();
  // tabel dibungkus agar bisa digeser di layar HP
  return out.replace(/<table/g, '<div class="geser"><table').replace(/<\/table>/g, "</table></div>");
}
