// backend/controllers/disputeController.js

const Dispute = require("../models/Dispute");

// -----------------------------
// Raise a dispute
// -----------------------------
exports.raiseDispute = async (req, res) => {
  try {
    const { roomId, title, description } = req.body;

    // Validate required fields
    if (!roomId || !title || !description) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create new dispute
    const dispute = new Dispute({
      roomId: Number(roomId),
      title,
      description
    });

    const savedDispute = await dispute.save();

    res.status(201).json({
      message: "Dispute raised successfully",
      dispute: savedDispute
    });
  } catch (error) {
    console.error("RAISE DISPUTE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// -----------------------------
// Resolve a dispute
// -----------------------------
exports.resolveDispute = async (req, res) => {
  try {
    const disputeId = req.params.id;
    const dispute = await Dispute.findById(disputeId);

    if (!dispute) {
      return res.status(404).json({ message: "Dispute not found" });
    }

    if (dispute.status === "Resolved") {
      return res.status(400).json({ message: "Dispute already resolved" });
    }

    dispute.status = "Resolved";
    await dispute.save();

    res.json({
      message: "Dispute resolved successfully",
      dispute
    });
  } catch (error) {
    console.error("RESOLVE DISPUTE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// -----------------------------
// Get all disputes for a room
// -----------------------------
exports.getDisputes = async (req, res) => {
  try {
    const { roomId } = req.params;

    if (!roomId) {
      return res.status(400).json({ message: "roomId is required" });
    }

    const disputes = await Dispute.find({ roomId: Number(roomId) }).sort({ createdAt: -1 });

    res.json(disputes);
  } catch (error) {
    console.error("GET DISPUTES ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};