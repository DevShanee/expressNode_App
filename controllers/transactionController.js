const db = require('../config/db');

// @desc    Get all transactions
// @route   GET /api/transactions
exports.getTransactions = async (req, res) => {
  try {
    const result = await db.query('SELECT id AS "_id", text, amount, created_at FROM transactions ORDER BY created_at DESC');
    
    return res.status(200).json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Add transaction
// @route   POST /api/transactions
exports.addTransaction = async (req, res) => {
  try {
    const { text, amount } = req.body;

    const query = 'INSERT INTO transactions (text, amount) VALUES ($1, $2) RETURNING id AS "_id", text, amount, created_at';
    const values = [text, amount];
    
    const result = await db.query(query, values);

    return res.status(201).json({
      success: true,
      data: result.rows[0]
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
exports.deleteTransaction = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await db.query('DELETE FROM transactions WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'No transaction found'
      });
    }

    return res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'Server Error'
    });
  }
};