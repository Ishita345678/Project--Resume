const Guardian = require("../models/Guardian")

// Add guardian
exports.addGuardian = async (req, res) => {
  try {

    const { guardianId } = req.body

    const relation = await Guardian.create({
      userId: req.user.id,
      guardianId
    })

    res.json(relation)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


// Get my guardians
exports.getMyGuardians = async (req, res) => {
  try {

    const guardians = await Guardian
      .find({ userId: req.user.id })
      .populate("guardianId", "name email")

    res.json(guardians)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


// Get people I protect
exports.getPeopleIProtect = async (req, res) => {
  try {

    const users = await Guardian
      .find({ guardianId: req.user.id })
      .populate("userId", "name email")

    res.json(users)

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}


// Remove guardian
exports.removeGuardian = async (req, res) => {
  try {

    const { id } = req.params

    await Guardian.deleteOne({
      _id: id,
      userId: req.user.id
    })

    res.json({ message: "Guardian removed" })

  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}