const express = require("express")
const router = express.Router()

const Guardian = require("../models/Guardian")
const User = require("../models/User")
const auth = require("../middleware/auth")

/* ---------------- ADD GUARDIAN ---------------- */

router.post("/", auth, async (req, res) => {
  try {

    const { email } = req.body

    const guardianUser = await User.findOne({ email })

    if (!guardianUser)
      return res.status(404).json({ error: "User not found" })

    if (guardianUser._id.equals(req.user.id))
      return res.status(400).json({ error: "Cannot add yourself" })

    const exists = await Guardian.findOne({
      userId: req.user.id,
      guardianId: guardianUser._id
    })

    if (exists)
      return res.status(400).json({ error: "Guardian already added" })

    const guardian = await Guardian.create({
      userId: req.user.id,
      guardianId: guardianUser._id
    })

    res.status(201).json(guardian)

  } catch (err) {
    res.status(500).json({ error: "Failed to add guardian" })
  }
})

/* ---------------- GET MY GUARDIANS ---------------- */

router.get("/", auth, async (req, res) => {
  try {

    const guardians = await Guardian
      .find({ userId: req.user.id })
      .populate("guardianId", "name email")

    res.json(guardians)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

/* ---------------- PEOPLE I PROTECT ---------------- */

router.get("/protecting", auth, async (req, res) => {
  try {

    const users = await Guardian
      .find({ guardianId: req.user.id })
      .populate("userId", "name email")

    res.json(users)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

/* ---------------- REMOVE GUARDIAN ---------------- */

router.delete("/:id", auth, async (req, res) => {
  try {

    const guardian = await Guardian.findById(req.params.id)

    if (!guardian)
      return res.status(404).json({ error: "Guardian not found" })

    if (!guardian.userId.equals(req.user.id))
      return res.status(403).json({ error: "Unauthorized" })

    await guardian.deleteOne()

    res.json({ success: true })

  } catch (err) {
    res.status(500).json({ error: "Failed to delete guardian" })
  }
})

module.exports = router