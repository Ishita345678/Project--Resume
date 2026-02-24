const mongoose = require("mongoose")

const messageSchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Conversation",
      required: true,
    },

    senderId: {
      type: String, // Supabase UUID
      required: true,
    },

    type: {
      type: String,
      enum: ["text", "system"],
      default: "text",
    },

    content: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
)

messageSchema.index({ conversationId: 1 })

module.exports = mongoose.model("Message", messageSchema)
