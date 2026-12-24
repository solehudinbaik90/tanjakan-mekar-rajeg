import shell from "@/lib/data/shell.json";
export default function Shell({ part }: { part: keyof typeof shell }) {
  // HTML statis hasil ekstraksi tema asli (sumber tepercaya, script & handler sudah dibuang)
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: shell[part] }} />;
}
