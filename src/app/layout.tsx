import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: { default: "Website Resmi Desa Tanjakan Mekar", template: "%s | Desa Tanjakan Mekar" }, description: "Kecamatan Rajeg, Kabupaten Tangerang, Banten" };
const ld = { "@context": "https://schema.org", "@type": "GovernmentOrganization", name: "Pemerintah Desa Tanjakan Mekar", url: "https://tanjakan-mekar-rajeg.vercel.app" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="id" data-denava-color="tourism" suppressHydrationWarning><body className="denava denava-fast-home"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />{children}</body></html>;
}
