const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  description: { type: String, required: true },
  amount: { type: Number, required: true },
  bucket: { 
    type: String, 
    enum: ['Needs', 'Wants', 'Savings'], 
    default: 'Wants' 
  },
  category: { 
    type: String, 
    default: 'General' 
  },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Transaction', TransactionSchema);