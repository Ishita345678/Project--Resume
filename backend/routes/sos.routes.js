const express = require("express")
const router = express.Router()

const SOS = require("../models/SOS")
const Guardian = require("../models/Guardian")
const auth = require("../middleware/auth")

/**
 * 🚨 TRIGGER SOS
 * AUTH REQUIRED
 */
router.post("/trigger", auth, async (req, res) => {
  try {
    // 1️⃣ Logged-in user (from Supabase JWT)
    const userId = req.user.id
    const { location } = req.body

    console.log("🚨 SOS triggered by user:", userId)
    console.log("📍 Location:", location)

    // 2️⃣ Fetch guardians for this user
    const guardians = await Guardian.find({ userId })

    const notifyGuardian = require("../utils/notifyGuardian")

// inside router.post("/trigger"...)
for (const guardian of guardians) {
  try {
    const status = await notifyGuardian(guardian)

    guardian.deliveryStatus = status
    guardian.lastNotifiedAt = new Date()
    await guardian.save()
  } catch {
    guardian.deliveryStatus = "failed"
    await guardian.save()
  }
}


    // 3️⃣ Create SOS record (SOURCE OF TRUTH)
    const sos = await SOS.create({
      userId,
      location,
      status: "active",
      createdAt: new Date(),
    })

    // 4️⃣ Return everything frontend needs
    res.json({
      sos,
      guardians,
    })
  } catch (err) {
    console.error("❌ SOS ERROR:", err)
    res.status(500).json({ error: "Failed to trigger SOS" })
  }
})

/**
 * ❌ CANCEL SOS
 */
router.post("/cancel/:id", auth, async (req, res) => {
  try {
    const sos = await SOS.findById(req.params.id)

    if (!sos) {
      return res.status(404).json({ error: "SOS not found" })
    }

    if (sos.userId !== req.user.id) {
      return res.status(403).json({ error: "Not authorized" })
    }

    sos.status = "cancelled"
    sos.cancelledAt = new Date()
    await sos.save()

    res.json({
      success: true,
      sos,
    })
  } catch (err) {
    console.error("❌ CANCEL ERROR:", err)
    res.status(500).json({ error: "Failed to cancel SOS" })
  }
})

module.exports = router
