import { useAuth } from "../context/AuthContext"
import { useEffect, useState } from "react"

export default function SOSActive({ sos, guardians = [], onCancel }) {
  const { token } = useAuth()
  const [elapsed, setElapsed] = useState("0:00")
  const [loading, setLoading] = useState(false)

  if (!sos) return null

  useEffect(() => {
    if (!sos.createdAt) return
    const start = new Date(sos.createdAt)

    const interval = setInterval(() => {
      const diff = Math.floor((new Date() - start) / 1000)
      const m = Math.floor(diff / 60)
      const s = diff % 60
      setElapsed(`${m}:${s.toString().padStart(2, "0")}`)
    }, 1000)

    return () => clearInterval(interval)
  }, [sos])

  async function cancelSOS() {
    if (loading) return
    setLoading(true)
    try {
      await fetch(`http://localhost:5000/api/sos/cancel/${sos._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      })
      onCancel()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#fff5f8] flex justify-center">
      <div className="w-full max-w-sm px-5 py-6">

        {/* TOP BAR */}
        <div className="bg-rose-500 text-white px-4 py-3 rounded-2xl flex justify-between items-center mb-6">
          <div>
            <h1 className="text-sm font-semibold">SOS ACTIVE</h1>
            <p className="text-xs opacity-90">Emergency mode enabled</p>
          </div>
          <div className="text-sm font-medium">{elapsed}</div>
        </div>

        {/* CENTER STATUS */}
        <div className="flex justify-center mb-6">
          <div className="w-40 h-40 rounded-full bg-rose-400 flex flex-col items-center justify-center text-white shadow-lg">
            <span className="text-lg font-semibold">SOS</span>
            <span className="text-xs mt-1 opacity-90">
              Help is on the way
            </span>
          </div>
        </div>

        {/* GUARDIANS */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h3 className="text-sm font-medium text-green-700 mb-1">
            Guardians Notified
          </h3>
          <p className="text-xs text-gray-500 mb-2">
            SMS sent to {guardians.length} guardians
          </p>

          {guardians.length > 0 ? (
            <ul className="text-sm space-y-1">
              {guardians.map((g) => (
                <li key={g._id} className="text-gray-700">
                  ● {g.name} — {g.deliveryStatus}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-gray-500">
              Notifying guardians…
            </p>
          )}
        </div>

        {/* LOCATION */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
          <h3 className="text-sm font-medium text-blue-600 mb-1">
            Location Tracking Active
          </h3>
          <p className="text-xs text-gray-500">
            Live updates every 15 seconds
          </p>
        </div>

        {/* AI CONTEXT */}
        <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
          <h3 className="text-sm font-medium text-yellow-600 mb-1">
            AI Context
          </h3>
          <p className="text-xs text-gray-500">
            Emergency context generated for responders
          </p>
        </div>

        {/* CANCEL */}
        <button
          onClick={cancelSOS}
          disabled={loading}
          className="w-full py-3 rounded-2xl bg-gray-200 text-gray-800 font-medium hover:bg-gray-300 disabled:opacity-60"
        >
          {loading ? "Cancelling…" : "Cancel SOS"}
        </button>

      </div>
    </div>
  )
}
