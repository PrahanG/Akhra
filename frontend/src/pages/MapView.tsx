// src/pages/MapView.tsx
import {
  GoogleMap,
  LoadScript,
  Marker,
  DirectionsRenderer,
} from "@react-google-maps/api";
import { useState, useEffect, useRef } from "react";
import { places, Place } from "../data/places.ts";
import Navigation from "@/components/Navigation.tsx";
import "../MapView.css";

const containerStyle = { width: "100%", height: "530px" };
const defaultCenter = { lat: 23.3441, lng: 85.3096 };

const categories = ["All", "Cultural", "Eco", "Festival"] as const;
type Category = typeof categories[number];

export default function MapView() {
  const [filter, setFilter] = useState<Category>("All");
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [distance, setDistance] = useState<string | null>(null);
  const [duration, setDuration] = useState<string | null>(null);

  const mapRef = useRef<google.maps.Map | null>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
        },
        (err) => console.log("Geolocation error:", err)
      );
    }
  }, []);

  const filteredPlaces =
    filter === "All" ? places : places.filter((p) => p.category === filter);

  const handleClick = (place: Place) => {
    setMapCenter({ lat: place.lat, lng: place.lng });
    setSelectedPlace(place);

    if (userLocation && mapRef.current) {
      const directionsService = new google.maps.DirectionsService();
      directionsService.route(
        {
          origin: userLocation,
          destination: { lat: place.lat, lng: place.lng },
          travelMode: google.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === "OK" && result) {
            setDirections(result);
            if (result.routes[0].legs[0]) {
              setDistance(result.routes[0].legs[0].distance?.text || null);
              setDuration(result.routes[0].legs[0].duration?.text || null);
            }
          } else {
            console.error("Error fetching directions", result);
          }
        }
      );
    }
  };

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "hsl(60, 30%, 95%)", // soft beige
        backgroundImage:
          "linear-gradient(135deg, rgba(245,245,220,0.2), rgba(245,245,220,0.05))",
      }}
    >
      <Navigation />

      {/* Category Filters */}
      <div className="relative z-20 pt-24 px-6 mb-6">
        <div className="flex justify-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm
                ${
                  filter === cat
                    ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                }`}
              onClick={() => {
                setFilter(cat);
                setSelectedPlace(null);
                setMapCenter(defaultCenter);
                setDirections(null);
                setDistance(null);
                setDuration(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Map + Locations List */}
      <div className="flex gap-6 px-6 max-w-7xl mx-auto">
        {/* Map */}
        <div className="flex-1 rounded-2xl shadow-md overflow-hidden">
          <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string}>
<GoogleMap
  mapContainerStyle={containerStyle}
  center={mapCenter}
  zoom={10}
  onLoad={(map: google.maps.Map) => {
    mapRef.current = map;
  }}
>

              {filteredPlaces.map((place) => (
                <Marker
                  key={place.id}
                  position={{ lat: place.lat, lng: place.lng }}
                  onClick={() => handleClick(place)}
                />
              ))}
              {directions && <DirectionsRenderer directions={directions} />}
            </GoogleMap>
          </LoadScript>
        </div>

        {/* List */}
        <div className="w-80 bg-white rounded-2xl shadow-md p-4 overflow-y-auto">
          <h3 className="font-semibold text-lg mb-3 text-gray-800">Destinations</h3>
          <div className="flex flex-col gap-2">
            {filteredPlaces.map((place) => (
              <button
                key={place.id}
                className={`px-4 py-2 text-left rounded-lg transition border
                  ${
                    selectedPlace?.id === place.id
                      ? "bg-blue-50 border-blue-400 text-blue-600 font-semibold"
                      : "bg-white border-gray-200 hover:bg-gray-50 text-gray-700"
                  }`}
                onClick={() => handleClick(place)}
              >
                {place.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Sidebar Drawer */}
      <div
        className={`fixed top-0 right-0 w-96 h-full bg-white shadow-xl border-l border-gray-200 p-6 transform transition-transform duration-500 ease-in-out z-50
          ${selectedPlace ? "translate-x-0" : "translate-x-full"}`}
      >
        {selectedPlace && (
          <>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">{selectedPlace.name}</h2>
              <button
                onClick={() => setSelectedPlace(null)}
                className="text-gray-500 hover:text-red-500"
              >
                ✕
              </button>
            </div>

            {selectedPlace.image && (
              <img
                src={selectedPlace.image}
                alt={selectedPlace.name}
                className="w-full rounded-lg mb-4 shadow-sm"
              />
            )}

            {selectedPlace.description && (
              <p className="text-gray-600 mb-4">{selectedPlace.description}</p>
            )}

            {distance && duration && (
              <div className="text-sm text-gray-500 mb-4">
                <p>📍 Distance: {distance}</p>
                <p>⏱ ETA: {duration}</p>
              </div>
            )}

            {userLocation && (
              <a
                href={`https://www.google.com/maps/dir/?api=1&origin=${userLocation.lat},${userLocation.lng}&destination=${selectedPlace.lat},${selectedPlace.lng}&travelmode=driving`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-5 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl font-medium hover:opacity-90 transition"
              >
                Start Navigation
              </a>
            )}
          </>
        )}
      </div>
    </div>
  );
}
