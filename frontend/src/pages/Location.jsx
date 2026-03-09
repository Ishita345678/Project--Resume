import { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import "leaflet/dist/leaflet.css"

export default function Location() {
  const [location, setLocation] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation not supported")
      setLoading(false)
      return
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: Math.round(position.coords.accuracy),
        })
        setLoading(false)
      },
      (err) => {
        setError("Location permission denied")
        setLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      }
    )

    return () => navigator.geolocation.clearWatch(watchId)
  }, [])

  return (
    <div className="min-h-screen bg-[#fff5f8] px-5 py-6 pb-24">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-semibold text-gray-900">
          Location
        </h1>
        <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
          🔔
        </div>
      </div>

      {/* TITLE */}
      <div className="text-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900">
          Your Location
        </h2>
        <div className="inline-flex items-center gap-2 mt-2 px-4 py-2 rounded-full bg-pink-100 text-pink-600 text-sm">
          📍 Location Services Active
        </div>
      </div>

      {/* MAP */}
      <div className="rounded-3xl overflow-hidden h-64 mb-6">
        {location ? (
          <MapContainer
            center={[location.lat, location.lng]}
            zoom={15}
            style={{ height: "100%", width: "100%" }}
          >
            <TileLayer
              attribution="© OpenStreetMap"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[location.lat, location.lng]}>
              <Popup>You are here</Popup>
            </Marker>
          </MapContainer>
        ) : (
          <div className="h-full flex items-center justify-center bg-[#fff0f4]">
            Loading map...
          </div>
        )}
      </div>

      {/* CURRENT LOCATION CARD */}
      <div className="bg-white rounded-3xl p-4 shadow-sm mb-5">
        <p className="font-medium text-gray-900 mb-1">
          Current Location
        </p>

        {loading && (
          <p className="text-sm text-gray-400">
            Fetching location…
          </p>
        )}

        {error && (
          <p className="text-sm text-red-500">
            {error}
          </p>
        )}

        {location && (
          <div className="text-sm text-gray-700 space-y-1">
            <p>
              <span className="text-gray-400">Coordinates:</span>{" "}
              {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
            </p>
            <p>
              <span className="text-gray-400">Accuracy:</span>{" "}
              ±{location.accuracy} meters
            </p>
          </div>
        )}
      </div>

      {/* SHARE BUTTON */}
      <button
        disabled={!location}
        className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-400 text-white font-semibold shadow-md mb-4 disabled:opacity-50"
      >
        Share Live Location
      </button>

      {/* PRIVACY NOTE */}
      <div className="bg-pink-100 text-pink-700 text-sm rounded-2xl p-4">
        <strong>Privacy:</strong> Your location is only shared with guardians
        during an active SOS.
      </div>

    </div>
  )
}