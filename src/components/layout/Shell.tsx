import { memo } from "react";
import shell from "@/lib/data/shell.json";
function Shell({ part }: { part: keyof typeof shell }) {
  // HTML statis hasil ekstraksi tema asli (sumber tepercaya, script & handler sudah dibuang)
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: shell[part] }} />;
}
export default memo(Shell);
