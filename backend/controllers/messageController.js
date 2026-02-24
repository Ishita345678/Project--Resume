const Message = require("../models/Message")
const Conversation = require("../models/Conversation")

// GET messages
exports.getMessages = async (req, res) => {
  try {
    const userId = req.user.id
    const { conversationId } = req.params

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: userId,
    })

    if (!conversation) {
      return res.status(403).json({ error: "Not allowed" })
    }

    const messages = await Message.find({ conversationId })
      .sort({ createdAt: 1 })

    res.json(messages)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

// SEND message
exports.sendMessage = async (req, res) => {
  try {
    const userId = req.user.id
    const { conversationId, content } = req.body

    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: userId,
    })

    if (!conversation) {
      return res.status(403).json({ error: "Not allowed" })
    }

    const message = await Message.create({
      conversationId,
      senderId: userId,
      content,
    })

    conversation.lastMessage = content
    await conversation.save()

    res.json(message)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}
