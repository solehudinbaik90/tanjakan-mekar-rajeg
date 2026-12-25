import partners from "@/lib/data/partners.json";
export default function PartnerSection() {
  // daftar digandakan agar geraknya tersambung tanpa putus
  return (
    <section aria-label="Sinergi program" className="mx-auto flex max-w-6xl items-stretch gap-2 p-4">
      <div className="flex w-28 shrink-0 flex-col justify-center rounded-lg bg-[#24503f] p-2 text-center text-white"><strong>SINERGI PROGRAM</strong><span className="text-[10px]">Kolaborasi dan mitra desa</span></div>
      <div className="partner-window min-w-0 flex-1 overflow-hidden">
        <div className="partner-track flex w-max">
          {[0, 1, 2, 3].flatMap((copy) => partners.map((p) => {
            const body = <><img src={p.logo} alt="" className="h-12 w-20 object-contain" /><span className="text-[12px]">{p.nama}</span></>;
            const cls = "mr-2 flex w-28 flex-col items-center gap-1 rounded-lg border p-2";
            return p.url ? <a key={copy + p.nama} href={p.url} aria-hidden={copy > 0} tabIndex={copy ? -1 : 0} className={cls}>{body}</a> : <div key={copy + p.nama} aria-hidden={copy > 0} className={cls}>{body}</div>;
          }))}
        </div>
      </div>
    </section>
  );
}
