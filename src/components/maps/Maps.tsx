"use client";
import dynamic from "next/dynamic";
const Office = dynamic(() => import("./OfficeMap"), { ssr: false });
const Territory = dynamic(() => import("./TerritoryMap"), { ssr: false });
export default function Maps() { return <div className="grid gap-3 md:grid-cols-2"><Office /><Territory /></div>; }
