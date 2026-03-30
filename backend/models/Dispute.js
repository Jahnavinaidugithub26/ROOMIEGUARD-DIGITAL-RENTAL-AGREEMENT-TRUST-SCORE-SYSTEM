const mongoose = require("mongoose");

const disputeSchema = new mongoose.Schema({
  roomId: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ["Pending", "Resolved"], default: "Pending" }
}, { timestamps: true });

module.exports = mongoose.model("Dispute", disputeSchema);