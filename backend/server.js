const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const sosRoutes = require("./routes/sos.routes")

const app = express()

// 🔥 MIDDLEWARE FIRST
app.use(cors())
app.use(express.json())
app.use("/api/guardians", require("./routes/guardian.routes"))
app.use(express.urlencoded({ extended: true }))

// 🔥 ROUTES AFTER MIDDLEWARE
app.use("/api/sos", sosRoutes)
app.use("/api/conversations", require("./routes/conversationRoutes"))
app.use("/api/messages", require("./routes/messageRoutes"))

app.get("/", (req, res) => {
  res.send("SafeShe Backend Running")
})

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected")
    app.listen(5000, () =>
      console.log("Server running on port 5000")
    )
  })
  .catch((err) => console.error(err))
