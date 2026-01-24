import { useState } from "react"
import Home from "./pages/Home"
import SOSActive from "./pages/SOSActive"

export default function App() {
  const [activeSOS, setActiveSOS] = useState(null)

  console.log("APP STATE 👉", activeSOS)

  return (
    <>
      {!activeSOS ? (
        <Home onTriggered={(sosData) => setActiveSOS(sosData)} />
      ) : (
        <SOSActive
          sos={activeSOS}
          onCancel={() => setActiveSOS(null)}
        />
      )}
    </>
  )
}
