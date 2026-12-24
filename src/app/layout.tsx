import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: { default: "Website Resmi Desa Kadipi Atas", template: "%s | Desa Kadipi Atas" }, description: "Kecamatan Pangkalan Lada, Kabupaten Kotawaringin Barat, Kalimantan Tengah" };
const ld = { "@context": "https://schema.org", "@type": "GovernmentOrganization", name: "Pemerintah Desa Kadipi Atas", url: "https://www.kadipiatas.desa.id" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id" data-denava-color="tourism" suppressHydrationWarning><body className="denava denava-fast-home"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />{children}</body></html>;
}
