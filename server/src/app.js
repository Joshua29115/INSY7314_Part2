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
const { registerRules, loginRules, paymentRules, failIfInvalid } = require('./middleware/validate');
const User = require('./models/User');
const Transaction = require('./models/Transaction');

dotenv.config();

const {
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

mongoose.set('strictQuery', true);
mongoose.connect(MONGODB_URI)
  .then(() => console.log('MongoDB connected (app)'))
  .catch(err => { console.error('MongoDB error:', err.message); process.exit(1); });

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);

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

app.use(express.json({ limit: '10kb' }));
app.use(sanitize);

const generalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300 });
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });
app.use(generalLimiter);

// sessions
app.use(session({
  secret: SESSION_SECRET,
  name: 'sid',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: MONGODB_URI, crypto: { secret: SESSION_SECRET } }),
  cookie: {
    secure: process.env.NODE_ENV !== 'test',
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 15 * 60 * 1000
  }
}));

// bind session to user-agent
app.use((req, res, next) => {
  const currentUA = req.headers['user-agent'];
  // Bind only if a UA exists; enforce only if both sides have a UA
  if (!req.session.ua && currentUA) {
    req.session.ua = currentUA;
  } else if (req.session.ua && currentUA && req.session.ua !== currentUA) {
    req.session.destroy(() => {});
    return res.status(401).json({ message: 'Session invalidated' });
  }
  next();
});

// routes
app.get('/api/health', (req, res) => res.json({ ok: true }));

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

app.get('/api/auth/me', (req, res) => {
  if (!req.session.userId) return res.status(401).json({ message: 'Not authenticated' });
  res.json({ userId: req.session.userId });
});

app.post('/api/auth/logout', (req, res) => {
  req.session.destroy(() => res.json({ message: 'Logged out' }));
});

app.post('/api/payments', paymentRules, failIfInvalid, async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ message: 'Not authenticated' });
  const { amount, currency, provider, payeeAccount, payeeSwiftCode } = req.body;

  const numAmt = Number(amount);
  if (!Number.isFinite(numAmt) || numAmt <= 0) return res.status(400).json({ message: 'Invalid amount' });

  const tx = await Transaction.create({
    userId: req.session.userId,
    amount: numAmt, currency, provider, payeeAccount, payeeSwiftCode, status: 'pending'
  });

  res.status(201).json({ message: 'Payment captured', id: tx._id });
});

app.get('/api/payments/mine', async (req, res) => {
  if (!req.session.userId) return res.status(401).json({ message: 'Not authenticated' });
  const list = await Transaction.find({ userId: req.session.userId }).sort({ createdAt: -1 });
  res.json(list);
});

module.exports = app;
//Code Attribution 
//OpenAI. 2025. Chat-GPT (Version 5.0). [Large language model]. Available at:https://chatgpt.com/share/68e8d01e-9a54-800a-9b6f-6c85a1ac3783[Accessed: 10 October 2025].
