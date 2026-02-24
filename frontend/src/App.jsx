import { useState } from "react"
import { useAuth } from "./context/AuthContext"

import Home from "./pages/Home"
import Guardian from "./pages/Guardian"
import Login from "./pages/Login"
import SOSActive from "./pages/SOSActive"
import BottomNav from "./components/BottomNav"

import Location from "./pages/Location"

export default function App() {
  const { user } = useAuth()

  const [sos, setSos] = useState(null)
  const [guardians, setGuardians] = useState([])
  const [activeTab, setActiveTab] = useState("home")

  function handleCancelSOS() {
    setSos(null)
  }

  // 🔐 AUTH GATE
  if (!user) {
    return <Login />
  }

  // 🚨 SOS ACTIVE (NO BOTTOM NAV, MOBILE CONTAINED)
  if (sos) {
    return (
      <div className="min-h-screen bg-[#fdf2f6] flex justify-center">
        <div className="w-full max-w-sm bg-[#fff5f8] shadow-lg">
          <SOSActive
            sos={sos}
            guardians={guardians}
            onCancel={handleCancelSOS}
          />
        </div>
      </div>
    )
  }

  // 🏠 NORMAL APP (MOBILE-FIRST WITH BOTTOM NAV)
  return (
    <div className="min-h-screen bg-[#fdf2f6] flex justify-center">
      <div className="w-full max-w-sm bg-[#fff5f8] pb-20 shadow-lg">

        {activeTab === "home" && (
          <Home setSos={setSos} />
        )}

        {activeTab === "guardians" && (
          <Guardian
            guardians={guardians}
            setGuardians={setGuardians}
          />
        )}

        {activeTab === "location" && <Location />}


        {activeTab === "settings" && (
          <div className="min-h-screen flex items-center justify-center text-gray-500">
            Settings screen coming soon
          </div>
        )}

        <BottomNav
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
      </div>
    </div>
  )
}
