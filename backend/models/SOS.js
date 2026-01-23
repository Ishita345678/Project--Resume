const mongoose = require("mongoose")

const sosSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: true,
    },
    location: {
      lat: Number,
      lng: Number,
    },
    status: {
      type: String,
      default: "active",
    },
  },
  { timestamps: true }
)

module.exports = mongoose.model("SOS", sosSchema)
