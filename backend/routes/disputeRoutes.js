const express = require("express");
const router = express.Router();

const {
  raiseDispute,
  resolveDispute,
  getDisputes
} = require("../controllers/disputeController");

// -----------------------------
// Guest mode: no auth required
// -----------------------------

// Raise a new dispute
router.post("/raise", raiseDispute);

// Resolve a dispute
router.put("/resolve/:id", resolveDispute);

// Get all disputes for a room
router.get("/:roomId", getDisputes);

module.exports = router;