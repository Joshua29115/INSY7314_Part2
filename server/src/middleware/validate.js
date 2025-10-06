const { body, validationResult } = require('express-validator');
const P = require('../utils/patterns');

const failIfInvalid = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  next();
};

const registerRules = [
  body('fullName').matches(P.FULL_NAME).withMessage('Invalid fullName'),
  body('username').matches(P.USERNAME).withMessage('Invalid username'),
  body('idNumber').matches(P.ID_NUMBER).withMessage('Invalid idNumber'),
  body('accountNumber').matches(P.ACCOUNT_NUMBER).withMessage('Invalid accountNumber'),
  body('password').matches(P.PASSWORD).withMessage('Weak password')
];

const loginRules = [
  body('username').matches(P.USERNAME).withMessage('Invalid username'),
  body('accountNumber').matches(P.ACCOUNT_NUMBER).withMessage('Invalid accountNumber'),
  body('password').matches(P.PASSWORD).withMessage('Invalid password format')
];

const paymentRules = [
  body('amount').matches(P.AMOUNT).withMessage('Invalid amount'),
  body('currency').matches(P.CURRENCY).withMessage('Invalid currency'),
  body('provider').matches(P.PROVIDER).withMessage('Invalid provider'),
  body('payeeAccount').matches(P.ACCOUNT_NUMBER).withMessage('Invalid payeeAccount'),
  body('payeeSwiftCode').matches(P.SWIFT_CODE).withMessage('Invalid SWIFT code')
];

module.exports = { failIfInvalid, registerRules, loginRules, paymentRules };
