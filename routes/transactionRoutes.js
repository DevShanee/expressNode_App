const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

// @desc    Get all transactions
// @route   GET /api/transactions
router.get('/', async (req, res) => {
  try {
    // Fetches all transactions from your MongoDB Atlas cluster
    const transactions = await Transaction.find().sort({ date: -1 });
    res.status(200).json(transactions);
  } catch (err) {
    // 500 Status is used for server/database connection issues
    res.status(500).json({ 
      success: false, 
      error: 'Server Error: Could not fetch transactions' 
    });
  }
});

// @desc    Add new transaction
// @route   POST /api/transactions
router.post('/', async (req, res) => {
  try {
    const { description, amount, bucket, category } = req.body;

    // Create the transaction in the database
    const newTransaction = await Transaction.create({
      description,
      amount,
      bucket, // e.g., 'Needs', 'Wants', 'Savings'
      category // e.g., 'Food', 'Rent'
    });

    res.status(201).json(newTransaction);
  } catch (err) {
    // 400 Status indicates a "Bad Request" (e.g., missing a required field)
    res.status(400).json({ 
      success: false, 
      error: err.message 
    });
  }
});

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
router.delete('/:id', async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ error: 'No transaction found' });
    }

    await transaction.deleteOne();
    res.status(200).json({ success: true, data: {} });
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;