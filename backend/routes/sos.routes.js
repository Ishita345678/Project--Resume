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

module.exports = router
