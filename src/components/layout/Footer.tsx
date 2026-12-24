"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import OfficeMap from "@/components/maps/Maps";
import Shell from "./Shell";
export default function Footer() {
  const [slot, setSlot] = useState<Element | null>(null);
  useEffect(() => { setSlot(document.querySelector(".footer-inner")); }, []);
  return <footer><Shell part="footer" />{slot && createPortal(<div className="p-4"><OfficeMap /></div>, slot)}</footer>;
}
