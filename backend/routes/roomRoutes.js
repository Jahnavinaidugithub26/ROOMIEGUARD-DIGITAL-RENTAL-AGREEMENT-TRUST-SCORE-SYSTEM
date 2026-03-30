const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createRoom,
  joinRoom,
  getRooms
} = require("../controllers/roomController");

router.post("/create", auth, createRoom);
router.post("/join", auth, joinRoom);
router.get("/", auth, getRooms);

module.exports = router;