import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

function ChangeView({ crimes }) {
  const map = useMap();

  useEffect(() => {
    if (crimes.length === 1) {
      // Zoom into searched city
      map.setView([crimes[0].lat, crimes[0].lng], 12, {
        animate: true,
      });
    } else if (crimes.length > 1) {
      // Show all cities
      const bounds = L.latLngBounds(
        crimes.map((c) => [c.lat, c.lng])
      );
      map.fitBounds(bounds, {
        padding: [60, 60],
      });
    } else {
      // Default India view
      map.setView([22.9734, 78.6569], 5);
    }
  }, [crimes, map]);

  return null;
}

function CrimeMapView({ crimes }) {
  return (
    <MapContainer
      center={[22.9734, 78.6569]}
      zoom={5}
      style={{
        height: "600px",
        width: "100%",
        borderRadius: "12px",
      }}
    >
      <ChangeView crimes={crimes} />

      <TileLayer
        attribution="&copy; OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {crimes.map((crime) => (
        <Marker
          key={crime.id}
          position={[crime.lat, crime.lng]}
        >
          <Popup>
            <h3>{crime.title}</h3>

            <b>City:</b> {crime.city}
            <br />

            <b>Risk:</b> {crime.level}
            <br />

            {crime.description}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default CrimeMapView;