const mongoose = require("mongoose")

const guardianSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model("Guardian", guardianSchema)
