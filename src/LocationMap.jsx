import React, { useMemo } from "react";
import { GoogleMap, useJsApiLoader, MarkerF } from "@react-google-maps/api";

const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const center = { lat: 1.2935, lng: 103.8389 };

const markers = [
  { key: "home", label: "Residence", position: { lat: 1.2935, lng: 103.8389 }, color: "#244B3F" },
  { key: "train", label: "MRT interchange", position: { lat: 1.2966, lng: 103.8454 }, color: "#6D2F58" },
  { key: "park", label: "River park", position: { lat: 1.2902, lng: 103.8327 }, color: "#548562" },
  { key: "market", label: "Heritage market", position: { lat: 1.2884, lng: 103.8421 }, color: "#C87445" },
];

const mapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
  clickableIcons: false,
  styles: [
    { featureType: "poi", stylers: [{ visibility: "off" }] },
    { featureType: "transit", stylers: [{ visibility: "simplified" }] },
  ],
};

const containerStyle = { width: "100%", height: "100%" };

function pinSvg(color) {
  return {
    path: "M12 0C5.4 0 0 5.4 0 12c0 9 12 22 12 22s12-13 12-22C24 5.4 18.6 0 12 0z",
    fillColor: color,
    fillOpacity: 1,
    strokeColor: "#ffffff",
    strokeWeight: 2,
    scale: 1.1,
    anchor: { x: 12, y: 34 },
  };
}

export default function LocationMap() {
  const { isLoaded, loadError } = useJsApiLoader({
    id: "google-map-script",
    googleMapsApiKey: apiKey ?? "",
  });

  const icons = useMemo(() => {
    if (!isLoaded || typeof window === "undefined" || !window.google) return {};
    return Object.fromEntries(
      markers.map((m) => [
        m.key,
        {
          ...pinSvg(m.color),
          anchor: new window.google.maps.Point(12, 34),
        },
      ]),
    );
  }, [isLoaded]);

  if (!apiKey) {
    return (
      <div className="map-fallback">
        Google Maps API key missing. Set <code>VITE_GOOGLE_MAPS_API_KEY</code> in <code>.env</code>.
      </div>
    );
  }
  if (loadError) {
    return <div className="map-fallback">Map failed to load.</div>;
  }
  if (!isLoaded) {
    return <div className="map-fallback">Loading map…</div>;
  }

  return (
    <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={15} options={mapOptions}>
      {markers.map((m) => (
        <MarkerF key={m.key} position={m.position} title={m.label} icon={icons[m.key]} />
      ))}
    </GoogleMap>
  );
}
