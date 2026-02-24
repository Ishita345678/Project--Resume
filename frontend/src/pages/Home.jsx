import SOSButton from "../components/SOSButton"
import { useAuth } from "../context/AuthContext"

export default function Home({ setSos }) {
  const { token } = useAuth()

  async function triggerSOS() {
    try {
      const res = await fetch("http://localhost:5000/api/sos/trigger", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          location: { lat: 28.61, lng: 77.23 },
        }),
      })

      if (!res.ok) {
        throw new Error("Failed to trigger SOS")
      }

      const data = await res.json()
      console.log("SOS CREATED 👉", data)

      // ✅ IMPORTANT FIX:
      // normalize SOS object shape
      const sosObject = data.sos ?? data

      setSos(sosObject)
    } catch (err) {
      console.error("Trigger SOS error:", err)
      alert("Failed to trigger SOS. Try again.")
    }
  }

  return (
    <div className="min-h-screen bg-[#fff5f8] flex justify-center">
      <div className="w-full max-w-sm px-5 py-6">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">
              SafeShe
            </h1>
            <p className="text-sm text-gray-500">
              All systems normal
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center font-semibold">
            S
          </div>
        </div>

        {/* STATUS PILL */}
        <div className="mb-6 flex justify-center">
          <div className="px-4 py-2 rounded-full bg-green-100 text-green-700 text-xs font-medium">
            You are safe right now
          </div>
        </div>

        {/* SOS CARD */}
        <div className="bg-white rounded-3xl p-6 shadow-lg mb-8 text-center">
          <SOSButton onTrigger={triggerSOS} />
          <p className="text-xs text-gray-400 mt-3">
            Press & hold for 3 seconds
          </p>
        </div>

        {/* FEATURES */}
        <div className="space-y-4">
          <Feature
            color="pink"
            title="Smart Fake Call"
            desc="Exit uncomfortable situations safely"
          />
          <Feature
            color="orange"
            title="Safety Timer"
            desc="Automatic check-in reminders"
          />
          <Feature
            color="green"
            title="My Guardians"
            desc="2 trusted contacts active"
          />
        </div>

        {/* TIP */}
        <div className="mt-6 bg-pink-100 text-pink-800 p-4 rounded-2xl text-sm">
          <strong>Tip:</strong> Keep your phone accessible and location enabled
          when heading out alone.
        </div>

      </div>
    </div>
  )
}

function Feature({ color, title, desc }) {
  const colors = {
    pink: "bg-pink-100 text-pink-600",
    orange: "bg-orange-100 text-orange-600",
    green: "bg-green-100 text-green-600",
  }

  return (
    <div className="bg-white rounded-2xl p-4 flex items-center shadow-sm">
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center mr-4 ${colors[color]}`}
      >
        ●
      </div>
      <div>
        <h3 className="font-medium text-gray-900">{title}</h3>
        <p className="text-sm text-gray-500">{desc}</p>
      </div>
    </div>
  )
}
