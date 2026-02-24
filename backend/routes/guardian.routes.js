const express = require("express")
const router = express.Router()

const Guardian = require("../models/Guardian")
const auth = require("../middleware/auth")

// ➕ Add Guardian
router.post("/", auth, async (req, res) => {
  try {
    const { name, phone } = req.body

    const guardian = await Guardian.create({
      userId: req.user.id,
      name,
      phone,
    })

    res.status(201).json(guardian)
  } catch (err) {
    res.status(500).json({ error: "Failed to add guardian" })
  }
})
//Remove Guardian
router.delete("/:id", auth, async (req, res) => {
  try {
    const guardian = await Guardian.findById(req.params.id)

    if (!guardian) {
      return res.status(404).json({ error: "Guardian not found" })
    }

    if (guardian.userId !== req.user.id) {
      return res.status(403).json({ error: "Unauthorized" })
    }

    await guardian.deleteOne()
    res.json({ success: true })
  } catch (err) {
    res.status(500).json({ error: "Failed to delete guardian" })
  }
})


// 📥 Get Guardians
router.get("/", auth, async (req, res) => {
  try {
    const guardians = await Guardian.find({
      userId: req.user.id,
      isActive: true,
    })

    res.json(guardians)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
//Update Guardian
router.put("/:id", auth, async (req, res) => {
  try {
    const guardian = await Guardian.findById(req.params.id)

    if (!guardian) {
      return res.status(404).json({ error: "Guardian not found" })
    }

    if (guardian.userId !== req.user.id) {
      return res.status(403).json({ error: "Unauthorized" })
    }

    guardian.name = req.body.name || guardian.name
    guardian.phone = req.body.phone || guardian.phone

    await guardian.save()
    res.json(guardian)
  } catch (err) {
    res.status(500).json({ error: "Failed to update guardian" })
  }
})
