const express = require("express");
const router = express.Router();
const Expense = require("../models/Expense");

// GET all expenses
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST new expense
router.post("/", async (req, res) => {
  try {
    const { title, amount, category, date } = req.body;

    if (!title || title.trim() === "")
      return res.status(400).json({ error: "Title is required" });
    if (amount <= 0)
      return res.status(400).json({ error: "Amount must be > 0" });

    const expense = new Expense({
      title: title.trim(),
      amount,
      category,
      date: date || new Date(),
    });

    await expense.save();
    res.status(201).json(expense);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
