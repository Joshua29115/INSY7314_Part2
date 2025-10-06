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
