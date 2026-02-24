const Conversation = require("../models/Conversation")

// GET all conversations of logged-in user
exports.getConversations = async (req, res) => {
  try {
    const userId = req.user.id

    const conversations = await Conversation.find({
      participants: userId,
    }).sort({ updatedAt: -1 })

    res.json(conversations)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// Create or get conversation
exports.createOrGetConversation = async (req, res) => {
  try {
    const userId = req.user.id
    const { otherUserId } = req.body

    if (!otherUserId) {
      return res.status(400).json({ error: "otherUserId required" })
    }

    let conversation = await Conversation.findOne({
      participants: { $all: [userId, otherUserId] },
      $expr: { $eq: [{ $size: "$participants" }, 2] },
    })

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [userId, otherUserId],
      })
    }

    res.json(conversation)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
