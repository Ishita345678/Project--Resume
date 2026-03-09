const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const http = require("http")
const { Server } = require("socket.io")

const sosRoutes = require("./routes/sos.routes")

const app = express()

// 🔥 MIDDLEWARE
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// 🔥 ROUTES
app.use("/api/guardians", require("./routes/guardian.routes"))
app.use("/api/sos", sosRoutes)
app.use("/api/conversations", require("./routes/conversationRoutes"))
app.use("/api/messages", require("./routes/messageRoutes"))

app.get("/", (req, res) => {
  res.send("SafeShe Backend Running")
})

/* ---------------- SOCKET SERVER ---------------- */

const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
})

io.on("connection", (socket) => {
  console.log("User connected:", socket.id)

  // Join conversation room
  socket.on("join_conversation", (conversationId) => {
    socket.join(conversationId)
    console.log("Joined room:", conversationId)
  })

  // Send message
  socket.on("send_message", (message) => {
    socket.to(message.conversationId).emit("receive_message", message)
  })

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id)
  })
})

/* ---------------- DATABASE ---------------- */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected")

    server.listen(5000, () => {
      console.log("Server running on port 5000")
    })
  })
  .catch((err) => console.error(err))