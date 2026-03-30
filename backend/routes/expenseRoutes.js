const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

const {
  createExpense,
  payExpense,
  getExpenses
} = require("../controllers/expenseController");

router.post("/create", createExpense);   // add expense
router.put("/pay/:id", payExpense);      // mark expense as paid
router.get("/:roomId", getExpenses);    // get all expenses of a room

module.exports = router;