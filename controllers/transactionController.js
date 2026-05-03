const Transaction = require('../models/Transaction');

// Logic for Intelligent Suggestions
const getBucketSuggestion = (description) => {
  const desc = description.toLowerCase();
  
  // High-priority keywords for "Needs"
  if (desc.includes('meralco') || desc.includes('rent') || desc.includes('water') || desc.includes('grocery')) {
    return { bucket: 'Needs', category: 'Rent' };
  }
  
  // Keywords for "Wants"
  if (desc.includes('netflix') || desc.includes('starbucks') || desc.includes('shopee') || desc.includes('lazada')) {
    return { bucket: 'Wants', category: 'Entertainment' };
  }
  
  // Keywords for "Savings"
  if (desc.includes('crypto') || desc.includes('maya savings') || desc.includes('investment')) {
    return { bucket: 'Savings', category: 'Investment' };
  }

  return { bucket: 'Wants', category: 'Food' }; // Default fallback
};

// @desc    Add new transaction with smart tagging
exports.addTransaction = async (req, res) => {
  try {
    const { description, amount } = req.body;
    
    // Use the smart logic to determine bucket and category if not provided
    const suggestions = getBucketSuggestion(description);
    
    const transaction = await Transaction.create({
      description,
      amount,
      bucket: req.body.bucket || suggestions.bucket,
      category: req.body.category || suggestions.category
    });

    res.status(201).json(transaction);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};