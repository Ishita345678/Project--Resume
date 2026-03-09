import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { io } from "socket.io-client"

const socket = io("http://localhost:5000")

export default function Chat() {
  const { conversationId } = useParams()
  const { token, user } = useAuth()

  const [messages, setMessages] = useState([])
  const [input, setInput] = useState("")

  useEffect(() => {
    fetchMessages()

    socket.emit("join_conversation", conversationId)

    socket.on("receive_message", (msg) => {
      if (msg.conversationId === conversationId) {
        setMessages((prev) => [...prev, msg])
      }
    })

    return () => {
      socket.off("receive_message")
    }
  }, [conversationId])

  async function fetchMessages() {
    const res = await fetch(
      `http://localhost:5000/api/messages/${conversationId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    const data = await res.json()
    if (res.ok) setMessages(data)
  }

  async function sendMessage() {
    if (!input.trim()) return

    const res = await fetch(
      "http://localhost:5000/api/messages",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          conversationId,
          content: input,
        }),
      }
    )

    const data = await res.json()

    if (res.ok) {
      socket.emit("send_message", data)
      setMessages((prev) => [...prev, data])
      setInput("")
    }
  }

  return (
    <div className="flex flex-col h-screen max-w-sm mx-auto bg-[#fff5f8]">

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg) => (
          <div
            key={msg._id}
            className={`p-3 rounded-2xl max-w-[75%] ${
              msg.senderId === user.id
                ? "bg-pink-500 text-white ml-auto"
                : "bg-white"
            }`}
          >
            {msg.content}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-4 flex gap-2 border-t bg-white">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded-full px-4 py-2"
          placeholder="Type message..."
        />
        <button
          onClick={sendMessage}
          className="bg-pink-500 text-white px-4 rounded-full"
        >
          Send
        </button>
      </div>

    </div>
  )
}