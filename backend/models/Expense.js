const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema({
  roomId: { type: Number, required: true },
  title: { type: String, required: true },
  amount: { type: Number, required: true }, // total amount
  members: { type: Number, required: true, default: 5 }, // total roommates
  paidBy: [
    {
      user: { type: String, required: true }, // username or userId
      share: { type: Number, required: true } // amount this user paid
    }
  ],
  paidBy: [{ type: String }],
isPaid: { type: Boolean, default: false }
});

module.exports = mongoose.model("Expense", expenseSchema);