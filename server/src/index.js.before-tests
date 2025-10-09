const fs = require('fs');
const https = require('https');
const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const morgan = require('morgan');
const hpp = require('hpp');
const rateLimit = require('express-rate-limit');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const sanitize = require('./middleware/sanitize');
const argon2 = require('argon2');

// validators & models
const { registerRules, loginRules, paymentRules, failIfInvalid } = require('./middleware/validate');
const User = require('./models/User');
const Transaction = require('./models/Transaction');

dotenv.config();

const {
  PORT = 8443,
  MONGODB_URI,
  SESSION_SECRET,
  FRONTEND_ORIGIN,
  NODE_ENV,
  PASSWORD_PEPPER
} = process.env;

if (!MONGODB_URI || !SESSION_SECRET || !FRONTEND_ORIGIN || !PASSWORD_PEPPER) {
  console.error('Missing required env vars.');
  process.exit(1);
}

// --- DB ---
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => { console.error('MongoDB error:', err.message); process.exit(1); });

// --- App ---
const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

// --- Security middleware ---
app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      "default-src": ["'self'"],
      "script-src": ["'self'"],
      "style-src": ["'self'", "'unsafe-inline'"],
      "img-src": ["'self'", "data:"],
      "connect-src": ["'self'", FRONTEND_ORIGIN],
      "frame-ancestors": ["'none'"]
    }
  },
  frameguard: { action: 'deny' },
  hsts: NODE_ENV === 'development' ? false : { maxAge: 31536000, includeSubDomains: true, preload: true }
}));
app.use(hpp());
app.use(compression());
app.use(morgan('combined'));
app.use(cors({
  origin: FRONTEND_ORIGIN,
  credentials: true,
  methods: ['GET','POST'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json({ limit: '10kb' })); // parse JSON first
app.use(sanitize);                        // then sanitize body/params

// --- Rate limits ---
const generalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300 });
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });
app.use(generalLimiter);

// --- Sessions ---
app.use(session({
  secret: SESSION_SECRET,
  name: 'sid',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: MONGODB_URI, crypto: { secret: SESSION_SECRET } }),
  cookie: {
    secure: true,
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000
  }
}));

// --- Bind session to User-Agent to reduce session hijacking ---
app.use((req, res, next) => {
  if (!req.session.ua) req.session.ua = req.headers['user-agent'];
  if (req.session.ua !== req.headers['user-agent']) {
    req.session.destroy(() => {});
    return res.status(401).json({ message: 'Session invalidated' });
  }
  next();
});

// --- Routes ---
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Register
app.post('/api/auth/register', registerRules, failIfInvalid, async (req, res) => {
  const { username, fullName, idNumber, accountNumber, password } = req.body;
  try {
    const passwordHash = await argon2.hash(password + PASSWORD_PEPPER, { type: argon2.argon2id });
    const user = await User.create({ username, fullName, idNumber, accountNumber, passwordHash });
    return res.status(201).json({ message: 'Registered', username: user.username });
  } catch (e) {
    if (e?.code === 11000) return res.status(400).json({ message: 'Username already exists' });
    return res.status(500).json({ message: 'Registration failed' });
  }
});

// Login
app.post('/api/auth/login', authLimiter, loginRules, failIfInvalid, async (req, res) => {
  const { username, accountNumber, password } = req.body;
  const user = await User.findOne({ username, accountNumber });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const ok = await argon2.verify(user.passwordHash, password + PASSWORD_PEPPER);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  req.session.regenerate(err => {
    if (err) return res.status(500).json({ message: 'Session error' });
    req.session.userId = user._id.toString();
    res.json({ message: 'Logged in' });
  });
});

// Me
app.get('/api/auth/me', (req, res) => {
  if (!req.session.userId) return res.status(401).json({ message: 'Not authenticated' });
  res.json({ userId: req.session.userId });
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(() => res.json({ message: 'Logged out' }));
});

// --- Payments ---
// Create payment (pending)
app.post('/api/payments', paymentRules, failIfInvalid, async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ message: 'Not authenticated' });
  const { amount, currency, provider, payeeAccount, payeeSwiftCode } = req.body;

  const numAmt = Number(amount);
  if (!Number.isFinite(numAmt) || numAmt <= 0) return res.status(400).json({ message: 'Invalid amount' });

  const tx = await Transaction.create({
    userId: req.session.userId,
    amount: numAmt,
    currency,
    provider,
    payeeAccount,
    payeeSwiftCode,
    status: 'pending'
  });

  res.status(201).json({ message: 'Payment captured', id: tx._id });
});

// List my payments
app.get('/api/payments/mine', async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ message: 'Not authenticated' });
  const list = await Transaction.find({ userId: req.session.userId }).sort({ createdAt: -1 });
  res.json(list);
});

// --- HTTPS server ---
const keyPath = path.join(__dirname, '..', 'certs', 'localhost-key.pem');
const certPath = path.join(__dirname, '..', 'certs', 'localhost.pem');

if (!fs.existsSync(keyPath) || !fs.existsSync(certPath)) {
  console.error('TLS certs missing. Run the mkcert step.');
  process.exit(1);
}

https.createServer({ key: fs.readFileSync(keyPath), cert: fs.readFileSync(certPath) }, app)
  .listen(PORT, () => console.log(`HTTPS API on https://localhost:${PORT}`));
