import { useState } from "react"
import Home from "./Home"
import Guardian from "./Guardian"

export default function App() {
  const [screen, setScreen] = useState("home")

  return screen === "home" ? (
    <Home onSOS={() => setScreen("guardian")} />
  ) : (
    <Guardian />
  )
}
