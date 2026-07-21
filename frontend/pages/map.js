import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

const Map = dynamic(() => import("../components/SimpleMap"), { ssr: false });

export default function MapPage() {
  return (
    <div style={{ padding: 0 }}>
      <h1 style={{ padding: 12 }}>Map Demo</h1>
      <div style={{ height: "80vh" }}>
        <Map />
      </div>
    </div>
  );
}
