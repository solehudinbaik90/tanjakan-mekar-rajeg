"use client";
import { useState } from "react";

export type Field = { name: string; label: string; options?: string[]; long?: boolean };

// tidak menyimpan data di situs: isian dirangkai menjadi pesan WhatsApp ke kantor desa
export default function WaForm({ title, fields }: { title: string; fields: Field[] }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const phone = process.env.NEXT_PUBLIC_DESA_WA;
  const input = "w-full rounded-lg border border-slate-400 bg-transparent p-2";

  function send(e: React.FormEvent) {
    e.preventDefault();
    const text = [`*${title}*`, ...fields.map((f) => `${f.label}: ${values[f.name]}`), `Waktu: ${new Date().toLocaleString("id-ID")}`].join("\n");
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }

  return (
    <form onSubmit={send} className="mx-auto max-w-md space-y-3 rounded-xl border border-slate-300 p-4">
      {fields.map((f) => {
        const props = { required: true, value: values[f.name] ?? "", className: input,
          onChange: (e: { target: { value: string } }) => setValues({ ...values, [f.name]: e.target.value }) };
        return (
          <label key={f.name} className="block text-[14px]">{f.label}
            {f.options ? <select {...props}><option value="">Pilih…</option>{f.options.map((o) => <option key={o} className="text-black">{o}</option>)}</select>
              : f.long ? <textarea rows={3} {...props} /> : <input {...props} />}
          </label>
        );
      })}
      <button disabled={!phone} className="w-full rounded-lg bg-(--brand) p-3 font-bold text-white disabled:opacity-50">Kirim lewat WhatsApp</button>
      <p className="text-[12px] opacity-70">{phone ? "Data tidak disimpan di situs ini. Petugas akan memverifikasi identitas Anda." : "Nomor WhatsApp kantor desa belum diatur."}</p>
    </form>
  );
}
