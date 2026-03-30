const express = require("express");
const router = express.Router();
const {
  createAgreement,
  acceptAgreement,
  getAgreements
} = require("../controllers/agreementController");

// PUBLIC routes — no auth required
router.post("/create", createAgreement);
router.put("/accept/:id", acceptAgreement);
router.get("/:roomId", getAgreements);

module.exports = router;