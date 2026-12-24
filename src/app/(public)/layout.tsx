import Header from "@/components/layout/Header";
import Navbar from "@/components/layout/Navbar";
import RunningTicker from "@/components/layout/RunningTicker";
import Footer from "@/components/layout/Footer";
import FloatingTools from "@/components/layout/FloatingTools";
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (<>
    <link rel="stylesheet" href="/theme/denava.css" precedence="default" />
    <div className="homestyle"><Navbar /><div className="body-absolute">
      <Header /><RunningTicker />
      <main id="denava-main-content" className="mx-auto max-w-6xl space-y-10 p-4">{children}</main>
      <Footer />
    </div></div>
    <FloatingTools />
  </>);
}
