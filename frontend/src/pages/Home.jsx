import SOSButton from "../components/SOSButton"
import { useAuth } from "../context/AuthContext"

export default function Home({ onTriggered }) {
  const { token } = useAuth()

  async function triggerSOS() {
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

    const data = await res.json()
    console.log("SOS CREATED 👉", data)
    onTriggered(data)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-sm p-6">
        
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-xl font-semibold">Welcome back</h1>
            <p className="text-sm text-gray-500">You're safe and protected</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-semibold">
            SA
          </div>
        </div>

        {/* SOS CARD */}
        <div className="bg-white rounded-2xl p-6 shadow mb-6 text-center">
          <div className="flex justify-between text-xs text-gray-400 mb-4">
            <span>Connected</span>
            <span>87%</span>
          </div>

          <SOSButton onTrigger={triggerSOS} />
        </div>

        {/* FEATURE CARDS */}
        <div className="space-y-3">
          <Feature color="blue" title="Smart Fake Call" desc="Discreet exit option" />
          <Feature color="orange" title="Safety Timer" desc="Set check-in reminder" />
          <Feature color="green" title="My Guardians" desc="2 guardians active" />
        </div>
      </div>
    </div>
  )
}

function Feature({ color, title, desc }) {
  const colors = {
    blue: "bg-blue-500",
    orange: "bg-orange-500",
    green: "bg-green-500",
  }

  return (
    <div className="bg-white rounded-xl p-4 flex items-center shadow">
      <div className={`w-10 h-10 rounded-lg ${colors[color]} mr-4`} />
      <div>
        <h3 className="font-medium">{title}</h3>
        <p className="text-sm text-gray-500">{desc}</p>
      </div>
    </div>
  )
}
