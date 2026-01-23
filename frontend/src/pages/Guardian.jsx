export default function Guardian() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* SOS Header */}
        <div className="bg-red-600 text-white px-4 py-3 flex justify-between items-center">
          <div>
            <h2 className="font-semibold">SOS ACTIVE</h2>
            <p className="text-xs opacity-90">Emergency mode enabled</p>
          </div>
          <div className="text-sm font-medium">0:00</div>
        </div>

        <div className="p-4 space-y-4">

          {/* Guardians Notified */}
          <div className="bg-green-100 rounded-xl p-4">
            <h3 className="font-medium text-green-800">
              Guardians Notified
            </h3>
            <p className="text-sm text-green-700 mt-1">
              SMS sent to 2 guardians
            </p>
            <ul className="mt-2 text-sm text-green-700 space-y-1">
              <li>● Mom – Delivered</li>
              <li>● Sarah – Delivered</li>
            </ul>
          </div>

          {/* Location Card */}
          <div className="bg-blue-100 rounded-xl p-4">
            <h3 className="font-medium text-blue-800">
              Location Tracking Active
            </h3>
            <p className="text-sm text-blue-700 mt-1">
              Live updates every 15 seconds
            </p>
            <p className="text-sm text-blue-700 mt-2">
              123 Main St, Downtown
            </p>
            <p className="text-xs text-blue-600 mt-1">
              GPS Confidence: High
            </p>
          </div>

          {/* AI Context */}
          <div className="bg-yellow-100 rounded-xl p-4">
            <h3 className="font-medium text-yellow-800">
              AI Context
            </h3>
            <p className="text-sm text-yellow-700 mt-1">
              User triggered SOS at 10:42 PM. Stationary for 2 minutes on a
              residential road. Movement detected before stopping.
            </p>
            <p className="text-xs text-yellow-600 mt-2">
              AI-generated context for assistance only
            </p>
          </div>

          {/* Cancel Button */}
          <button className="w-full mt-2 py-3 rounded-xl bg-gray-200 text-gray-800 font-medium">
            Cancel SOS
          </button>
        </div>
      </div>
    </div>
  )
}
