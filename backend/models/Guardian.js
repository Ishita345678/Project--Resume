const mongoose = require("mongoose")

const guardianSchema = new mongoose.Schema({
  ownerId: String,          // user who added
  guardianUserId: String,   // real Supabase user
  name: String,
  phone: String,
  lastNotifiedAt: Date,
  deliveryStatus: {
    type: String,
    enum: ["pending", "sent", "failed"],
    default: "pending",
  },
})
