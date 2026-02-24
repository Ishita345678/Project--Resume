const mongoose = require("mongoose")

const conversationSchema = new mongoose.Schema(
  {
    participants: {
      type: [String], // Supabase UUIDs
      required: true,
    },

    isEmergency: {
      type: Boolean,
      default: false,
    },

    lastMessage: String,
  },
  { timestamps: true }
)

conversationSchema.index({ participants: 1 })

module.exports = mongoose.model("Conversation", conversationSchema)
