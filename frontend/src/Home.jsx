import { useRef, useState } from "react"

export default function Home({ onSOS }) {
  const timerRef = useRef(null)
  const [holding, setHolding] = useState(false)

  const startHold = () => {
    setHolding(true)
    timerRef.current = setTimeout(() => {
      onSOS()
    }, 3000)
  }

  const cancelHold = () => {
    setHolding(false)
    clearTimeout(timerRef.current)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-8">
      <div className="w-full max-w-sm px-4">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-xl font-semibold">Welcome back</h1>
            <p className="text-sm text-gray-500">
              You're safe and protected
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-semibold">
            SA
          </div>
        </div>

        {/* SOS Card */}
        <div className="bg-white rounded-2xl shadow-md p-4 mb-6">
          <div className="flex justify-between text-xs text-gray-500 mb-3">
            <span>Connected</span>
            <span>87%</span>
          </div>

          <div className="flex justify-center my-6">
            <button
              onMouseDown={startHold}
              onMouseUp={cancelHold}
              onMouseLeave={cancelHold}
              onTouchStart={startHold}
              onTouchEnd={cancelHold}
              className={`w-44 h-44 rounded-full flex flex-col items-center justify-center text-white transition-all duration-200
                ${holding ? "bg-red-700 scale-95" : "bg-red-600"}
              `}
            >
              <span className="text-xl font-bold">HOLD SOS</span>
              <span className="text-xs opacity-80 mt-1">
                Press & hold for 3s
              </span>
            </button>
          </div>

          <p className="text-center text-xs text-gray-400">
            No tracking active. Tap features below to activate.
          </p>
        </div>

        {/* Feature Cards */}
        <FeatureCard
          color="bg-blue-500"
          title="Smart Fake Call"
          subtitle="Discreet exit option"
        />

        <FeatureCard
          color="bg-orange-500"
          title="Safety Timer"
          subtitle="Set check-in reminder"
        />

        <FeatureCard
          color="bg-green-500"
          title="My Guardians"
          subtitle="2 guardians active"
        />
      </div>
    </div>
  )
}

function FeatureCard({ title, subtitle, color }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-4 mb-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 ${color} rounded-lg`} />
        <div>
          <p className="font-medium">{title}</p>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
      </div>
      <span className="text-gray-400 text-xl">›</span>
    </div>
  )
}
