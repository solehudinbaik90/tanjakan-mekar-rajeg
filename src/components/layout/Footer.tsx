"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import Shell from "./Shell";
const OfficeMap = dynamic(() => import("@/components/maps/OfficeMap"), { ssr: false });
const TerritoryMap = dynamic(() => import("@/components/maps/TerritoryMap"), { ssr: false });
export default function Footer() {
  const [slots, setSlots] = useState<HTMLElement[]>([]);
  useEffect(() => {
    const boxes = Array.from(document.querySelectorAll<HTMLElement>(".map-home-box"));
    boxes.forEach((b) => { b.style.height = "auto"; });
    setSlots(boxes);
  }, []);
  return <footer><Shell part="footer" />
    {slots[0] && createPortal(<OfficeMap />, slots[0])}
    {slots[1] && createPortal(<TerritoryMap />, slots[1])}
  </footer>;
}
