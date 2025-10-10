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
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
