// MEC451 Technical Systems: Express server
// Serves the REST API under /api and the 3D single-page frontend from /public.
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import api from './routes/api.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, '..');
const PORT = Number(process.env.PORT) || 3000;

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '100kb' }));

// small request logger
app.use((req, res, next) => {
  const t = Date.now();
  res.on('finish', () => { if (req.path.startsWith('/api')) console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${Date.now() - t} ms)`); });
  next();
});

app.use('/api', api);

// libraries installed by npm, served locally (works offline after npm install)
app.use('/vendor/three', express.static(path.join(ROOT, 'node_modules', 'three'), { maxAge: '7d' }));
app.use('/vendor/katex', express.static(path.join(ROOT, 'node_modules', 'katex', 'dist'), { maxAge: '7d' }));

app.use(express.static(path.join(ROOT, 'public')));

// SPA fallback: every non-API route returns index.html
app.get('*', (req, res) => res.sendFile(path.join(ROOT, 'public', 'index.html')));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Server error' });
});

app.listen(PORT, () => {
  console.log(`\n  MEC451 Technical Systems is running`);
  console.log(`  ➜  http://localhost:${PORT}\n`);
});
