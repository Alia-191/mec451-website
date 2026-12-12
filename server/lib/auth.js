// Doctor login. The password is the ADMIN_PASSWORD environment variable
// (set it in Vercel → Settings → Environment Variables). On your own computer,
// if it is not set, the password is "admin123" so you can try the panel.
// A login returns a signed token valid for 7 days. Changing the password logs everyone out.
import crypto from 'node:crypto';

const DAYS = 7;
export function adminPassword() {
  return process.env.ADMIN_PASSWORD || (process.env.VERCEL ? '' : 'admin123');
}

const sign = (exp, pass) => crypto.createHmac('sha256', 'mec451-admin:' + pass).update(String(exp)).digest('base64url');
const same = (a, b) => {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
};

// simple brute-force guard: 8 wrong tries per 15 minutes per address
const tries = new Map();
function tooMany(ip) {
  const now = Date.now();
  const list = (tries.get(ip) || []).filter(t => now - t < 15 * 60e3);
  tries.set(ip, list);
  return list.length >= 8;
}

export function login(password, ip) {
  const pass = adminPassword();
  if (!pass) return { error: 'The admin password is not set yet (ADMIN_PASSWORD).', status: 503 };
  if (tooMany(ip)) return { error: 'Too many tries. Wait 15 minutes.', status: 429 };
  if (!same(password || '', pass)) {
    tries.get(ip).push(Date.now());
    return { error: 'Wrong password', status: 401 };
  }
  const exp = Date.now() + DAYS * 864e5;
  return { token: `${exp}.${sign(exp, pass)}`, expires: exp };
}

export function verify(token) {
  const pass = adminPassword();
  if (!pass || typeof token !== 'string') return false;
  const [exp, sig] = token.split('.');
  if (!exp || !sig || Number(exp) < Date.now()) return false;
  return same(sig, sign(exp, pass));
}

export function requireAdmin(req, res, next) {
  const h = req.get('authorization') || '';
  if (verify(h.replace(/^Bearer\s+/i, ''))) return next();
  res.status(401).json({ error: 'Please log in again' });
}
