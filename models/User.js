const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  emergencyContacts: [
    {
      name: String,
      phone: String
    }
  ],
  role: {
    type: String,
    enum: ["user", "guardian"],
    default: "user"
  }
});

module.exports = mongoose.model("User", UserSchema);
