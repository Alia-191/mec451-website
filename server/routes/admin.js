// Doctor-only API: log in, edit lectures, add lectures, upload lecture files.
import express, { Router } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { handleUpload } from '@vercel/blob/client';
import { login, requireAdmin, adminPassword } from '../lib/auth.js';
import { readOverrides, writeOverrides, storageMode, uploadMode, saveFile, LOCAL_DIR } from '../lib/store.js';
import { getModules, editableLecture, cleanLecture, baseModules, COLORS } from '../lib/content.js';

const admin = Router();
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

const FILE_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png', 'image/jpeg'
];
const MAX_FILE = 100 * 1024 * 1024;

admin.get('/status', (req, res) => {
  res.json({ passwordSet: !!adminPassword(), localDefault: !process.env.ADMIN_PASSWORD && !process.env.VERCEL, storage: storageMode(), upload: uploadMode() });
});

admin.post('/login', (req, res) => {
  const r = login(req.body?.password, req.ip);
  if (r.error) return res.status(r.status).json({ error: r.error });
  res.json(r);
});

// everything below needs the doctor's token
admin.use(requireAdmin);

admin.get('/check', (req, res) => res.json({ ok: true }));

admin.get('/modules', wrap(async (req, res) => {
  const o = await readOverrides({ fresh: true });
  const live = await getModules();
  const num = new Map(live.map(m => [m.id, m.number]));
  const hidden = new Set(o.hidden);
  const rows = [
    ...baseModules.map(m => {
      const e = o.edits[m.id];
      return { id: m.id, title: e?.title || m.title, titleAr: e?.titleAr || m.titleAr, icon: e?.icon || m.icon, color: e?.color || m.color, kind: 'base', edited: !!e, hidden: hidden.has(m.id), number: num.get(m.id) || null, updatedAt: e?.updatedAt || null };
    }),
    ...o.added.map(a => ({ id: a.id, title: a.title, titleAr: a.titleAr, icon: a.icon, color: a.color, kind: 'added', edited: false, hidden: hidden.has(a.id), number: num.get(a.id) || null, updatedAt: a.updatedAt }))
  ];
  res.json({ storage: storageMode(), modules: rows });
}));

admin.get('/modules/:id', wrap(async (req, res) => {
  const l = await editableLecture(req.params.id);
  if (!l) return res.status(404).json({ error: 'Lecture not found' });
  res.json({ id: req.params.id, ...l });
}));

// save a built-in lecture's edit, or an added lecture
admin.put('/modules/:id', wrap(async (req, res) => {
  const id = req.params.id;
  const o = await readOverrides({ fresh: true });
  const base = baseModules.find(m => m.id === id);
  const i = o.added.findIndex(a => a.id === id);
  if (!base && i < 0) return res.status(404).json({ error: 'Lecture not found' });
  const clean = cleanLecture(req.body, base?.color || o.added[i]?.color);
  if (base) o.edits[id] = clean;
  else o.added[i] = { id, ...clean };
  await writeOverrides(o);
  res.json({ ok: true, id });
}));

admin.post('/modules', wrap(async (req, res) => {
  const o = await readOverrides({ fresh: true });
  const slug = String(req.body?.title || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || `lecture-${baseModules.length + o.added.length + 1}`;
  const taken = new Set([...baseModules.map(m => m.id), ...o.added.map(a => a.id)]);
  let id = slug, n = 2;
  while (taken.has(id)) id = `${slug}-${n++}`;
  const clean = cleanLecture(req.body, COLORS[(baseModules.length + o.added.length) % COLORS.length]);
  o.added.push({ id, ...clean });
  await writeOverrides(o);
  res.json({ ok: true, id });
}));

// added lecture: delete it. Built-in lecture: go back to the original text.
admin.delete('/modules/:id', wrap(async (req, res) => {
  const id = req.params.id;
  const o = await readOverrides({ fresh: true });
  if (o.edits[id]) delete o.edits[id];
  else if (o.added.some(a => a.id === id)) o.added = o.added.filter(a => a.id !== id);
  else return res.status(404).json({ error: 'Nothing to delete' });
  o.hidden = o.hidden.filter(x => x !== id || baseModules.some(m => m.id === id));
  await writeOverrides(o);
  res.json({ ok: true });
}));

admin.post('/modules/:id/hidden', wrap(async (req, res) => {
  const id = req.params.id;
  const o = await readOverrides({ fresh: true });
  if (!baseModules.some(m => m.id === id) && !o.added.some(a => a.id === id)) return res.status(404).json({ error: 'Lecture not found' });
  o.hidden = o.hidden.filter(x => x !== id);
  if (req.body?.hidden) o.hidden.push(id);
  await writeOverrides(o);
  res.json({ ok: true });
}));

// ---- file upload ----------------------------------------------------
// On Vercel the browser uploads straight to Vercel Blob (no size limit from the server);
// this route only hands out a short-lived upload permission to the logged-in doctor.
admin.post('/upload', wrap(async (req, res) => {
  if (uploadMode() !== 'client') return res.status(503).json({ error: 'Storage is not connected' });
  try {
    const out = await handleUpload({
      body: req.body,
      request: req,
      token: process.env.BLOB_READ_WRITE_TOKEN,
      onBeforeGenerateToken: async () => ({ allowedContentTypes: FILE_TYPES, maximumSizeInBytes: MAX_FILE, addRandomSuffix: true })
    });
    res.json(out);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}));

// On your computer files are saved in .local-data/uploads.
// On Vercel without a read-write token the file goes through the server (Vercel allows ~4.5 MB).
admin.post('/upload-local', express.raw({ type: () => true, limit: MAX_FILE }), wrap(async (req, res) => {
  const name = String(req.query.name || 'file').replace(/[^\w.\- ]+/g, '_').slice(-80);
  if (uploadMode() === 'server') {
    const type = req.get('content-type') || 'application/octet-stream';
    if (!FILE_TYPES.includes(type)) return res.status(400).json({ error: 'Only PDF, PowerPoint, Word or images' });
    return res.json({ url: await saveFile(name, req.body, type), name });
  }
  if (uploadMode() !== 'local') return res.status(404).json({ error: 'Not available' });
  const dir = path.join(LOCAL_DIR, 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  const file = `${crypto.randomBytes(4).toString('hex')}-${name}`;
  fs.writeFileSync(path.join(dir, file), req.body);
  res.json({ url: `/local-uploads/${encodeURIComponent(file)}`, name });
}));

admin.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message || 'Server error' }));

export default admin;
