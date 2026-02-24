import { useEffect, useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

const BASE_URL = "http://localhost:5000/api/guardians"
const CONVO_URL = "http://localhost:5000/api/conversations"

export default function Guardian({
  guardians = [],
  setGuardians = () => {},
}) {
  const { token } = useAuth()
  const navigate = useNavigate()

  const [search, setSearch] = useState("")
  const [showAdd, setShowAdd] = useState(false)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [loading, setLoading] = useState(false)

  // 📥 FETCH GUARDIANS
  useEffect(() => {
    async function fetchGuardians() {
      try {
        const res = await fetch(BASE_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })

        const data = await res.json()
        setGuardians(Array.isArray(data) ? data : [])
      } catch (err) {
        console.error("Fetch guardians failed", err)
      }
    }

    if (token) {
      fetchGuardians()
    }
  }, [token, setGuardians])

  const filteredGuardians = guardians.filter((g) =>
    g.name?.toLowerCase().includes(search.toLowerCase())
  )

  // ➕ ADD GUARDIAN
  async function addGuardian() {
    if (!name.trim() || !phone.trim()) return

    setLoading(true)
    try {
      const res = await fetch(BASE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, phone }),
      })

      const newGuardian = await res.json()

      if (res.ok) {
        setGuardians((prev) => [...prev, newGuardian])
        setName("")
        setPhone("")
        setShowAdd(false)
      } else {
        console.error(newGuardian)
      }
    } catch (err) {
      console.error("Add guardian failed", err)
    } finally {
      setLoading(false)
    }
  }

  // ❌ DELETE GUARDIAN
  async function deleteGuardian(id) {
    try {
      await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setGuardians((prev) => prev.filter((g) => g._id !== id))
    } catch (err) {
      console.error("Delete guardian failed", err)
    }
  }

  // 💬 OPEN CHAT
  async function openChat(guardian) {
    try {
      const res = await fetch(CONVO_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          otherUserId: guardian.userId, // must be real Supabase UUID
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        console.error("Conversation error:", data)
        return
      }

      navigate(`/chat/${data._id}`)
    } catch (err) {
      console.error("Open chat failed", err)
    }
  }

  return (
    <div className="min-h-screen bg-[#fff5f8] px-5 py-6 pb-24">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-lg font-semibold text-gray-900">
          Guardians
        </h1>
        <button
          onClick={() => setShowAdd(true)}
          className="w-10 h-10 rounded-xl bg-pink-500 text-white text-xl flex items-center justify-center"
        >
          +
        </button>
      </div>

      {/* SEARCH */}
      <input
        placeholder="Search guardians..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-4 px-4 py-3 rounded-2xl bg-white border border-pink-100 shadow-sm"
      />

      {/* LIST */}
      <div className="space-y-4">
        {filteredGuardians.map((g) => (
          <div
            key={g._id}
            onClick={() => openChat(g)}
            className="bg-white rounded-3xl p-4 flex justify-between items-center shadow-sm cursor-pointer hover:bg-pink-50 transition"
          >
            <div>
              <p className="font-medium text-gray-900">{g.name}</p>
              <p className="text-sm text-gray-500">{g.phone}</p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation()
                deleteGuardian(g._id)
              }}
              className="text-gray-400 text-xl"
            >
              ×
            </button>
          </div>
        ))}

        {filteredGuardians.length === 0 && (
          <p className="text-sm text-gray-400 text-center">
            No guardians found
          </p>
        )}
      </div>

      {/* ADD MODAL */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-6 w-80">
            <h3 className="text-lg font-semibold mb-4">
              Add Guardian
            </h3>

            <input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mb-3 px-4 py-2 border rounded-xl"
            />

            <input
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mb-4 px-4 py-2 border rounded-xl"
            />

            <div className="flex gap-3">
              <button
                onClick={() => setShowAdd(false)}
                className="flex-1 py-2 rounded-xl bg-gray-200"
              >
                Cancel
              </button>
              <button
                onClick={addGuardian}
                disabled={loading}
                className="flex-1 py-2 rounded-xl bg-pink-500 text-white"
              >
                {loading ? "Adding…" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
