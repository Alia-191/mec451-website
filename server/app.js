// MEC451 Technical Systems: the Express app (REST API under /api + static frontend).
// Used by server/server.js locally and by index.js on Vercel.
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import api from './routes/api.js';
import admin from './routes/admin.js';
import { LOCAL_DIR } from './lib/store.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(__dirname, '..', 'public');

const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true); // real visitor address on Vercel (used by the login guard)
app.use(express.json({ limit: '3mb' }));

// small request logger
app.use((req, res, next) => {
  const t = Date.now();
  res.on('finish', () => { if (req.path.startsWith('/api')) console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now() - t} ms)`); });
  next();
});

app.use('/api/admin', admin);
app.use('/api', api);

// files uploaded from the admin panel while running on your computer
app.use('/local-uploads', express.static(path.join(LOCAL_DIR, 'uploads')));

// static frontend (on Vercel the public/ folder is served by the CDN instead)
app.use(express.static(PUBLIC, { maxAge: '1h' }));

// the site uses #/ routes, so any other page goes back to the home page
app.get('*', (req, res) => res.redirect('/'));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

export default app;
