import { Users } from "lucide-react";
import partners from "@/lib/data/partners.json";
export default function PartnerSection() {
  // daftar digandakan agar geraknya tersambung tanpa putus
  return (
    <section aria-label="Sinergi program" className="mx-auto flex w-full max-w-[1200px] flex-col gap-2 p-3 md:flex-row md:items-stretch">
      <div className="relative z-10 flex min-h-[100px] w-full shrink-0 flex-col items-center justify-center rounded-lg bg-cover bg-center p-3 text-center text-white md:w-[260px]"
        style={{ backgroundImage: "linear-gradient(rgba(20,70,55,.75),rgba(20,70,55,.75)), url(/images/slide/1.jpg)" }}>
        <Users size={22} />
        <strong className="text-[20px] leading-tight">SINERGI PROGRAM</strong>
        <span className="text-[12px]">Kolaborasi dan mitra desa</span>
      </div>
      <div className="partner-window min-w-0 flex-1 overflow-hidden">
        <div className="partner-track flex w-max">
          {[0, 1, 2, 3].flatMap((copy) => partners.map((p) => {
            const body = <><img src={p.logo} alt="" className="h-12 w-20 object-contain" /><span className="block w-full text-center text-[12px] leading-tight text-slate-800">{p.nama}</span></>;
            const cls = "mr-2 flex w-[120px] flex-col items-center gap-1 rounded-lg border border-slate-200 bg-white p-2 text-center";
            return p.url ? <a key={copy + p.nama} href={p.url} aria-hidden={copy > 0} tabIndex={copy ? -1 : 0} className={cls}>{body}</a> : <div key={copy + p.nama} aria-hidden={copy > 0} className={cls}>{body}</div>;
          }))}
        </div>
      </div>
    </section>
  );
}
