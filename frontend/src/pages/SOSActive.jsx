export default function SOSActive({ onCancel }) {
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

        {/* CONTENT */}
        <div className="p-4 space-y-4">

          {/* 👥 GUARDIANS */}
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

          {/* 📍 LOCATION */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
            <h3 className="font-medium text-blue-800 mb-1">
              Location Tracking Active
            </h3>
            <p className="text-sm text-blue-700">
              Live updates every 15 seconds
            </p>
            <p className="text-sm text-blue-700 mt-2">
              123 Main St, Downtown
            </p>
            <p className="text-xs text-blue-600 mt-1">
              GPS Confidence: High
            </p>
          </div>

          {/* 🤖 AI CONTEXT */}
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
            <h3 className="font-medium text-yellow-800 mb-1">
              AI Context
            </h3>
            <p className="text-sm text-yellow-700">
              User triggered SOS at 10:42 PM. Stationary for 2 minutes on a
              residential road. Movement detected before stopping.
            </p>
            <p className="text-xs text-yellow-600 mt-2">
              AI-generated context for assistance only
            </p>
          </div>

          {/* ❌ CANCEL BUTTON */}
          <button
            onClick={onCancel}
            className="w-full py-3 mt-2 bg-gray-200 rounded-xl text-gray-800 font-medium hover:bg-gray-300"
          >
            Cancel SOS
          </button>

          <p className="text-xs text-gray-400 text-center">
            You can cancel within 2 minutes of activation
          </p>
        </div>
      </div>
    </div>
  )
}
