const express = require("express")
const router = express.Router()
const SOS = require("../models/SOS")
const auth = require("../middleware/auth") 

// Trigger SOS (AUTH PROTECTED)
router.post("/trigger", auth, async (req, res) => {
  try {
    console.log("AUTH USER 👉", req.user)
    console.log("BODY 👉", req.body)

    const sos = await SOS.create({
      userId: req.user.id,
      location: req.body.location
    })

    res.json(sos)
  } catch (err) {
    console.error("SOS ERROR 👉", err)
    res.status(500).json({ error: err.message })
  }
})
console.log("SOS MODEL:", SOS);

router.post("/cancel/:id", auth, async (req, res) => {
  try {
    const sosId = req.params.id

    const sos = await SOS.findById(sosId)

    if (!sos) {
      return res.status(404).json({ error: "SOS not found" })
    }

    // safety: only owner can cancel
    if (sos.userId !== req.user.id) {
      return res.status(403).json({ error: "Not authorized" })
    }

    sos.status = "cancelled"
    sos.cancelledAt = new Date()

    await sos.save()

    res.json({
      success: true,
      message: "SOS cancelled",
      sos,
    })
  } catch (err) {
    console.error("CANCEL SOS ERROR 👉", err)
    res.status(500).json({ error: "Failed to cancel SOS" })
  }
})


module.exports = router
