import { useState } from "react"
import { supabase } from "../lib/supabase"

export default function Login() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)

  const login = async () => {
    if (!email) return alert("Enter email")

    setLoading(true)
    const { error } = await supabase.auth.signInWithOtp({ email })

    setLoading(false)

    if (error) {
      alert(error.message)
    } else {
      alert("Check your email for login link")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="flex flex-col gap-4 w-80">
        <h1 className="text-3xl font-bold text-center">SafeShe Login</h1>

        <input
          type="email"
          placeholder="Enter your email"
          className="p-3 rounded text-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={login}
          disabled={loading}
          className="bg-red-600 p-3 rounded font-bold hover:bg-red-700"
        >
          {loading ? "Sending..." : "Login"}
        </button>
      </div>
    </div>
  )
}
