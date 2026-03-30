// backend/controllers/expenseController.js

const Expense = require("../models/Expense");
const User = require("../models/User");
const calculateTrustScore = require("../utils/trustScore");

// Create a new expense
exports.createExpense = async (req, res) => {
  try {
    const { roomId, title, amount, dueDate } = req.body;

    if (!roomId) {
      return res.status(400).json({ message: "roomId is required" });
    }

    const expense = new Expense({
      roomId: Number(roomId), // ensure it’s a number
      title,
      amount,
      dueDate,
      isPaid: false
    });

    const savedExpense = await expense.save();

    res.status(201).json({
      message: "Expense created successfully",
      expense: savedExpense
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Pay an expense and update trust score
exports.payExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ message: "Expense not found" });

    const user = "guest"; // since no login
    const members = 5; // total roommates

    // initialize if not present
    if (!expense.paidBy) expense.paidBy = [];

    // check already paid
    if (expense.paidBy.includes(user)) {
      return res.status(400).json({ message: "You already paid" });
    }

    const share = expense.amount / members;

    // reduce remaining amount
    expense.amount = expense.amount - share;

    // store user
    expense.paidBy.push(user);

    // mark paid if finished
    if (expense.amount <= 0) {
      expense.isPaid = true;
      expense.amount = 0;
    }

    await expense.save();

    res.json({
      message: "Payment Successful ✅",
      remainingAmount: expense.amount,
      yourShare: share
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all expenses for a room
exports.getExpenses = async (req, res) => {
  try {
    const { roomId } = req.params;

    // Convert roomId from string to Number to match schema
    const expenses = await Expense.find({ roomId: Number(roomId) });

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};