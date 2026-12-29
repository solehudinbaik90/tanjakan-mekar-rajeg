const RULES: [RegExp, string][] = [
  [/profil-wilayah/, "/profil-wilayah"], [/sejarah-terbentuknya/, "/sejarah"], [/data-statistik\/([a-z-]+)/, "/data-statistik/$1"],
  [/status-idm/, "/status-idm"], [/indeks-desa/, "/indeks-desa"], [/layanan-mandiri/, "/layanan-mandiri"], [/kehadiran/, "/kehadiran"],
  ...["pemerintah", "data-wilayah", "data-perkembangan", "status-sdgs", "peta", "arsip", "galeri", "jdih-kalteng", "cari-penduduk", "data-kelompok-rentan", "data-laporan-bulanan", "infografis-apbdes", "pembangunan", "lapak"]
    .map((p): [RegExp, string] => [new RegExp(`^/${p}(/|$)`), `/${p}`]),
];

export function toLocal(href: string, label: string): string | null {
  if (/visi\s*(dan|&)\s*misi/i.test(label)) return "/visi-misi";
  if (/warga\s*negara/i.test(label)) return "/data-statistik/warga-negara";
  if (/^(#|mailto:|tel:|javascript:)/.test(href)) return null;
  const url = new URL(href, location.origin);
  if (url.origin !== location.origin && !url.hostname.endsWith("desa.id")) return null;
  for (const [rule, to] of RULES) {
    const m = url.pathname.match(rule);
    if (m) return to.replace("$1", m[1] ?? "");
  }
  return href.startsWith("/") && !href.startsWith("//") ? href : null;
}
