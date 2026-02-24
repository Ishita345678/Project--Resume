const express = require("express")
const router = express.Router()
const auth = require("../middleware/auth")
const {
  getConversations,
  createOrGetConversation,
} = require("../controllers/conversationController")

router.get("/", auth, getConversations)
router.post("/", auth, createOrGetConversation)

module.exports = router
