import { useAuth } from "../context/AuthContext"

export default function SOSActive({ sos, onCancel }) {
  const { token } = useAuth()

  // 🔒 REQUIRED GUARD
  if (!sos) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading emergency data…</p>
      </div>
    )
  }

  async function cancelSOS() {
    try {
      const res = await fetch(
        `http://localhost:5000/api/sos/cancel/${sos._id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      )

      if (!res.ok) throw new Error("Cancel failed")

      onCancel()
    } catch (err) {
      console.error("Cancel SOS error:", err)
      alert("Failed to cancel SOS. Try again.")
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-sm">

        {/* 🔴 TOP BAR */}
        <div className="bg-red-600 text-white px-4 py-3 rounded-b-2xl flex justify-between items-center">
          <div>
            <h1 className="text-lg font-semibold">SOS ACTIVE</h1>
            <p className="text-xs opacity-90">Emergency mode enabled</p>
          </div>
          <div className="text-sm font-medium">0:00</div>
        </div>

        <div className="p-4 space-y-4">
          {/* Guardians */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <h3 className="font-medium text-green-800 mb-1">
              Guardians Notified
            </h3>
            <p className="text-sm text-green-700 mb-2">
              SMS sent to 2 guardians
            </p>
            <ul className="text-sm text-green-700 space-y-1">
              <li>● Mom — Delivered</li>
              <li>● Sarah — Delivered</li>
            </ul>
          </div>

          {/* Location */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h3 className="font-medium text-blue-800 mb-1">
              Location Tracking Active
            </h3>
            <p className="text-sm text-blue-700">
              Live updates every 15 seconds
            </p>
          </div>

          {/* AI */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <h3 className="font-medium text-yellow-800 mb-1">
              AI Context
            </h3>
            <p className="text-sm text-yellow-700">
              Emergency context generated for responders
            </p>
          </div>

          {/* Cancel */}
          <button
            onClick={cancelSOS}
            className="w-full py-3 bg-gray-200 rounded-xl font-medium hover:bg-gray-300"
          >
            Cancel SOS
          </button>
        </div>
      </div>
    </div>
  )
}
