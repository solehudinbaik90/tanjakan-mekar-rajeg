"use client";
import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import village from "@/lib/data/village.json";
export default function LeafletMap({ territory = false }: { territory?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const center: L.LatLngTuple = [village.lat, village.lng];
    const map = L.map(ref.current!, { scrollWheelZoom: false }).setView(center, 15);
    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    if (token) L.tileLayer(`https://api.mapbox.com/styles/v1/mapbox/satellite-streets-v12/tiles/{z}/{x}/{y}?access_token=${token}`, { tileSize: 512, zoomOffset: -1, attribution: "© Mapbox © OpenStreetMap" }).addTo(map);
    else L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "© OpenStreetMap" }).addTo(map);
    if (territory) map.fitBounds(L.polygon(village.polygon as unknown as L.LatLngExpression[][][]).addTo(map).getBounds());
    else L.circleMarker(center, { radius: 9 }).addTo(map);
    return () => { map.remove(); };
  }, [territory]);
  return <div ref={ref} className="isolate rounded" style={{ height: 240, width: "100%" }} aria-label={territory ? "Peta wilayah desa" : "Peta kantor desa"} />;
}
