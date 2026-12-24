import village from "@/lib/data/village.json";
export async function GET() {
  const base = process.env.SHALAT_API_URL ?? "https://api.aladhan.com/v1/timings";
  const date = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Pontianak" }).format(new Date()).replaceAll("/", "-");
  try {
    const res = await fetch(`${base}/${date}?latitude=${village.lat}&longitude=${village.lng}&method=20`, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error();
    return Response.json((await res.json()).data.timings);
  } catch { return Response.json({ error: "Jadwal tidak tersedia" }, { status: 502 }); }
}
