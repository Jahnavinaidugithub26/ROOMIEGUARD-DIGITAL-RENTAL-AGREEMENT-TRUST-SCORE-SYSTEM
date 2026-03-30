// backend/models/Agreement.js
const mongoose = require("mongoose");

const agreementSchema = new mongoose.Schema({
  roomId: { type: Number, required: true },          // always a number
  title: { type: String, required: true },
  content: { type: String, required: true },
  createdBy: { type: String, default: "guest" },     // no login
  acceptedBy: { type: [String], default: [] },       // always an array
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Agreement", agreementSchema);