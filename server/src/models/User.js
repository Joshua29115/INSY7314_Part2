const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true, minlength: 3, maxlength: 20 },
  fullName: { type: String, required: true, minlength: 2, maxlength: 50 },
  idNumber: { type: String, required: true },
  accountNumber: { type: String, required: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ['customer'], default: 'customer' }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
