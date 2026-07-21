import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function SimpleMap() {
  const center = [0.0, 37.0]; // Example: Kenya-ish
  return (
    <MapContainer center={center} zoom={13} style={{ height: "100%", width: "100%" }}>
      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {/* Example raster overlay (replace URL below with your tile server or precomputed tiles) */}
      {/* <TileLayer
        url="https://your-tile-server/{z}/{x}/{y}.png"
        opacity={0.6}
      /> */}
      <Marker position={center}>
        <Popup>Sample location (replace with campus coords)</Popup>
      </Marker>
    </MapContainer>
  );
}
