function sanitizeObject(obj) {
  if (!obj || typeof obj !== 'object') return;
  for (const key of Object.keys(obj)) {
    // Remove potentially dangerous keys for Mongo
    if (key.startsWith('$') || key.includes('.')) {
      delete obj[key];
      continue;
    }
    sanitizeObject(obj[key]);
  }
}

/**
 * Sanitize request payloads to reduce NoSQL injection risk.
 * We intentionally avoid touching req.query because on Express 5
 * it's a readonly getter and not safely assignable.
 */
module.exports = function sanitizeBodyParams(req, res, next) {
  if (req.body) sanitizeObject(req.body);
  if (req.params) sanitizeObject(req.params);
  next();
};
