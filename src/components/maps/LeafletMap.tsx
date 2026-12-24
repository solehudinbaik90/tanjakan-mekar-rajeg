"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import village from "@/lib/data/village.json";

interface VillageData {
  lat: number;
  lng: number;
  polygon: number[][][][];
}

interface LeafletMapProps {
  territory?: boolean;
  height?: number | string;
}

const villageData = village as VillageData;

export default function LeafletMap({
  territory = false,
  height = 240,
}: LeafletMapProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const center: L.LatLngTuple = [villageData.lat, villageData.lng];
    const map = L.map(container, { scrollWheelZoom: false }).setView(
      center,
      15
    );

    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

    if (token) {
      L.tileLayer(
        `https://mapbox.com{z}/{x}/{y}?access_token=${token}`,
        {
          tileSize: 512,
          zoomOffset: -1,
          attribution: "© Mapbox © OpenStreetMap",
        }
      ).addTo(map);
    } else {
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap",
      }).addTo(map);
    }

    if (territory && villageData.polygon?.length > 0) {
      const polygon = L.polygon(
        villageData.polygon as unknown as L.LatLngExpression[][][],
        {
          color: "#16a34a",
          weight: 2,
          fillColor: "#22c55e",
          fillOpacity: 0.25,
        }
      )
        .bindPopup("Wilayah Desa Tanjakan Mekar")
        .addTo(map);

      const bounds = polygon.getBounds();
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [16, 16] });
      }
    } else {
      L.circleMarker(center, {
        radius: 9,
        color: "#dc2626",
        weight: 2,
        fillColor: "#ef4444",
        fillOpacity: 0.85,
      })
        .bindPopup("Kantor Desa Tanjakan Mekar")
        .addTo(map);
    }

    return () => {
      map.remove();
    };
  }, [territory]);

  return (
    <div
      ref={ref}
      className="isolate z-0 w-full rounded-lg border border-neutral-200"
      style={{ height }}
      aria-label={
        territory
          ? "Peta wilayah Desa Tanjakan Mekar"
          : "Peta kantor Desa Tanjakan Mekar"
      }
    />
  );
}
