import { useRef, useState } from "react"

export default function SOSButton({ onTrigger }) {
  const timerRef = useRef(null)
  const [holding, setHolding] = useState(false)

  const startHold = () => {
    setHolding(true)
    timerRef.current = setTimeout(() => {
      onTrigger()
    }, 3000)
  }

  const cancelHold = () => {
    setHolding(false)
    clearTimeout(timerRef.current)
  }

  return (
    <div
      onPointerDown={startHold}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      className="flex flex-col items-center"
    >
      <div
        className={`w-44 h-44 rounded-full flex flex-col items-center justify-center text-white font-bold transition-all
        ${holding ? "bg-red-800 scale-95" : "bg-red-600"}`}
      >
        <span className="text-xl">HOLD SOS</span>
        <span className="text-xs opacity-80 mt-1">Press & hold for 3s</span>
      </div>

      <p className="mt-4 text-sm text-gray-500">
        No tracking active. Tap features below to activate.
      </p>
    </div>
  )
}
