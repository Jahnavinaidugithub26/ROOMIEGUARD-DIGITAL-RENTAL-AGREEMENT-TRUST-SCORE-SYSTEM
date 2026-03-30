// backend/controllers/agreementController.js
const Agreement = require("../models/Agreement");

// Create a new agreement
exports.createAgreement = async (req, res) => {
  try {
    const { roomId, title, content } = req.body;

    if (!roomId || !title || !content) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const agreement = new Agreement({
      roomId: Number(roomId),   // ✅ ensure number
      title,
      content,
      createdBy: "guest",       // no login
      acceptedBy: []            // always initialized
    });

    const savedAgreement = await agreement.save();

    res.status(201).json({
      message: "Agreement created successfully",
      agreement: savedAgreement
    });
  } catch (error) {
    console.error("CREATE AGREEMENT ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// Accept an agreement
exports.acceptAgreement = async (req, res) => {
  try {
    const agreement = await Agreement.findById(req.params.id);
    if (!agreement) return res.status(404).json({ message: "Agreement not found" });

    if (!agreement.acceptedBy) agreement.acceptedBy = []; // safety

    if (!agreement.acceptedBy.includes("guest")) {
      agreement.acceptedBy.push("guest");
      await agreement.save();
    }

    res.json({ message: "Agreement accepted successfully", agreement });
  } catch (error) {
    console.error("ACCEPT AGREEMENT ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};

// Get all agreements for a room
exports.getAgreements = async (req, res) => {
  try {
    const agreements = await Agreement.find({ roomId: Number(req.params.roomId) });
    res.json(agreements);
  } catch (error) {
    console.error("GET AGREEMENTS ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};