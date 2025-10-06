const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true, min: 0.01 },
  currency: { type: String, enum: ['ZAR', 'USD', 'EUR', 'GBP', 'AUD'], required: true },
  provider: { type: String, enum: ['SWIFT'], default: 'SWIFT' },
  payeeAccount: { type: String, required: true },
  payeeSwiftCode: { type: String, required: true },
  status: { type: String, enum: ['pending'], default: 'pending' }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);
