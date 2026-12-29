"use client";
import dynamic from "next/dynamic";
const Map = dynamic(() => import("./TerritoryMap"), { ssr: false });
export default function TerritoryView() { return <Map />; }
