const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  trustScore: { type: Number, default: 100 },
  role: { type: String, enum: ["user", "admin"], default: "user" },
  rooms: [{ type: mongoose.Schema.Types.ObjectId, ref: "Room" }]
}, { timestamps: true });

module.exports = mongoose.models.User || mongoose.model("User", userSchema);