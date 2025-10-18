/* Minimal Express server with Google OAuth and auth endpoints */
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';

const app = express();
const PORT = process.env.PORT || 4000;

const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:8080';
const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret_change_me';
const MONGODB_URI = process.env.MONGODB_URI || '';
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || '';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || '';

// Google OAuth config
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GOOGLE_REDIRECT_PATH = process.env.GOOGLE_REDIRECT_PATH || '/auth/google/callback';
const SERVER_BASE_URL = process.env.SERVER_BASE_URL || `http://localhost:${PORT}`;
const GOOGLE_REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI || `${SERVER_BASE_URL}${GOOGLE_REDIRECT_PATH}`;

if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
  console.warn('[server] Missing GOOGLE_CLIENT_ID/GOOGLE_CLIENT_SECRET in environment. Google login will fail.');
}

app.use(express.json());
app.use(
  cors({
    origin: FRONTEND_URL,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// MongoDB (Mongoose) setup
const userSchema = new mongoose.Schema(
  {
    email: { type: String, index: true, unique: true, sparse: true },
    name: String,
    provider: { type: String, enum: ['password', 'google'], required: true },
    // Profile fields
    phone: String,
    avatarUrl: String,
    address: String,
    city: String,
    state: String,
    country: String,
    zip: String,
    // Stats
    servicesCount: { type: Number, default: 0 },
    teamUsersCount: { type: Number, default: 0 },
    technicianRating: { type: Number, min: 0, max: 5, default: 0 },
  },
  { timestamps: true }
);
const User = mongoose.models.User || mongoose.model('User', userSchema);

async function ensureDb() {
  if (!MONGODB_URI) {
    console.warn('[server] MONGODB_URI not set; continuing without DB');
    return;
  }
  if (mongoose.connection.readyState === 1) return; // already connected
  await mongoose.connect(MONGODB_URI, { dbName: process.env.MONGODB_DB || undefined });
  console.log('[server] Connected to MongoDB');
}

// Helper to issue a demo JWT (no DB). In production, validate credentials and user records.
function issueToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });
}

// Auth middleware: verify Bearer token and attach req.userEmail
function auth(req, res, next) {
  const hdr = req.headers.authorization || '';
  const m = hdr.match(/^Bearer\s+(.+)$/i);
  if (!m) return res.status(401).json({ error: 'Missing Authorization header' });
  try {
    const decoded = jwt.verify(m[1], JWT_SECRET);
    req.userEmail = decoded.sub;
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Current user profile
app.get('/me', auth, async (req, res) => {
  try {
    await ensureDb();
    if (!MONGODB_URI) return res.json({ email: req.userEmail });
    const doc = await User.findOne({ email: req.userEmail }).lean();
    if (!doc) return res.status(404).json({ error: 'User not found' });
    const {
      email,
      name,
      provider,
      createdAt,
      updatedAt,
      _id,
      phone,
      avatarUrl,
      address,
      city,
      state,
      country,
      zip,
      servicesCount,
      teamUsersCount,
      technicianRating,
    } = doc;
    return res.json({
      id: _id,
      email,
      name,
      provider,
      createdAt,
      updatedAt,
      phone,
      avatarUrl,
      address,
      city,
      state,
      country,
      zip,
      servicesCount,
      teamUsersCount,
      technicianRating,
    });
  } catch (e) {
    console.error('[me error]', e);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Update current user's profile
app.put('/me', auth, async (req, res) => {
  try {
    await ensureDb();
    const allowed = [
      'name',
      'phone',
      'avatarUrl',
      'address',
      'city',
      'state',
      'country',
      'zip',
      'servicesCount',
      'teamUsersCount',
      'technicianRating',
    ];
    const update = {};
    for (const k of allowed) {
      if (k in (req.body || {})) update[k] = req.body[k];
    }
    const doc = await User.findOneAndUpdate(
      { email: req.userEmail },
      { $set: update },
      { new: true, upsert: true }
    ).lean();
    return res.json(doc);
  } catch (e) {
    console.error('[me update error]', e);
    return res.status(500).json({ error: 'Server error' });
  }
});

// Email/password sign-in (stub)
app.post('/auth/signin', async (req, res) => {
  const { email, name } = req.body || {};
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }
  try {
    await ensureDb();
    if (MONGODB_URI) {
      await User.findOneAndUpdate(
        { email },
        { $setOnInsert: { email }, $set: { provider: 'password', name: name || undefined } },
        { upsert: true, new: true }
      );
    }
  } catch (e) {
    console.error('[signin db error]', e);
  }
  const token = issueToken({ sub: email, provider: 'password' });
  res.json({ accessToken: token });
});

// Email/password sign-up (stub)
app.post('/auth/signup', async (req, res) => {
  const { email, name } = req.body || {};
  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }
  try {
    await ensureDb();
    if (MONGODB_URI) {
      await User.findOneAndUpdate(
        { email },
        { $setOnInsert: { email }, $set: { provider: 'password', name: name || undefined } },
        { upsert: true, new: true }
      );
    }
  } catch (e) {
    console.error('[signup db error]', e);
  }
  const token = issueToken({ sub: email, provider: 'password' });
  res.json({ accessToken: token });
});

// Start Google OAuth
app.get('/auth/google', (req, res) => {
  const redirectUri = GOOGLE_REDIRECT_URI;
  const scope = encodeURIComponent('openid email profile');
  const state = encodeURIComponent(req.query.state || '');
  const url =
    'https://accounts.google.com/o/oauth2/v2/auth' +
    `?client_id=${encodeURIComponent(GOOGLE_CLIENT_ID || '')}` +
    `&redirect_uri=${encodeURIComponent(redirectUri)}` +
    `&response_type=code` +
    `&scope=${scope}` +
    `&access_type=offline` +
    `&prompt=consent` +
    (state ? `&state=${state}` : '');
  console.log('[auth/google] redirecting to Google with redirect_uri=', redirectUri);
  res.redirect(url);
});

// Google OAuth callback: exchange code and redirect to frontend with a JWT we issue
app.get(GOOGLE_REDIRECT_PATH, async (req, res) => {
  const { code, state } = req.query;
  if (!code) {
    return res.status(400).send('Missing code');
  }
  try {
    // Exchange code for tokens
    const params = new URLSearchParams();
    params.append('code', code);
    params.append('client_id', GOOGLE_CLIENT_ID || '');
    params.append('client_secret', GOOGLE_CLIENT_SECRET || '');
    params.append('redirect_uri', GOOGLE_REDIRECT_URI);
    params.append('grant_type', 'authorization_code');

    const tokenResp = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });
    const tokenJson = await tokenResp.json();
    if (!tokenResp.ok) {
      console.error('[google token error]', tokenJson);
      return res.status(500).send('Failed to exchange code');
    }

    // Get user info via ID token
    const idToken = tokenJson.id_token;
    let email = undefined;
    let name = undefined;
    if (idToken) {
      const parts = idToken.split('.');
      if (parts.length === 3) {
        const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString('utf8'));
        email = payload.email;
        name = payload.name || payload.given_name || undefined;
      }
    }

    // Upsert user in DB
    try {
      await ensureDb();
      if (MONGODB_URI && email) {
        await User.findOneAndUpdate(
          { email },
          { $setOnInsert: { email }, $set: { provider: 'google', name: name || undefined } },
          { upsert: true, new: true }
        );
      }
    } catch (e) {
      console.error('[google upsert error]', e);
    }

    // Issue our own app JWT
    const appToken = issueToken({ sub: email || 'google_user', provider: 'google' });

    // Redirect to frontend callback with token and optional state
    const redirectUrl = new URL(process.env.GOOGLE_FRONTEND_CALLBACK || `${FRONTEND_URL}/auth/callback`);
    redirectUrl.searchParams.set('token', appToken);
    if (state) redirectUrl.searchParams.set('state', state);
    res.redirect(redirectUrl.toString());
  } catch (err) {
    console.error(err);
    res.status(500).send('OAuth error');
  }
});

app.get('/health', (_, res) => res.json({ ok: true }));

// Create Razorpay order
app.post('/payments/create-order', async (req, res) => {
  try {
    if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
      return res.status(400).json({ error: 'Razorpay credentials not configured' });
    }
    const { amount, currency = 'INR', receipt, notes, plan } = req.body || {};
    if (!amount) return res.status(400).json({ error: 'amount (in paise) is required' });
    const auth = Buffer.from(`${RAZORPAY_KEY_ID}:${RAZORPAY_KEY_SECRET}`).toString('base64');
    const body = {
      amount: Number(amount),
      currency,
      receipt: receipt || `rcpt_${Date.now()}`,
      notes: { plan: plan || 'custom', ...(notes || {}) },
    };
    const r = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
    const data = await r.json();
    if (!r.ok) {
      console.error('[razorpay order error]', data);
      return res.status(500).json({ error: 'Failed to create order', details: data });
    }
    return res.json({ order: data, key: RAZORPAY_KEY_ID });
  } catch (e) {
    console.error('[payments/create-order error]', e);
    return res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, async () => {
  console.log(`[server] listening on http://localhost:${PORT}`);
  console.log(`[server] FRONTEND_URL=${FRONTEND_URL}`);
  console.log(`[server] GOOGLE_REDIRECT_URI=${GOOGLE_REDIRECT_URI}`);
  if (MONGODB_URI) {
    try {
      await ensureDb();
    } catch (e) {
      console.error('[server] MongoDB connection failed', e);
    }
  }
});
