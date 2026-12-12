// Where the doctor's edits are saved.
//  - On Vercel: Vercel Blob (free). Needs the BLOB_READ_WRITE_TOKEN that Vercel adds
//    when a Blob store is connected to the project.
//  - On your computer (npm start): a local folder .local-data/
// Every save writes a new file content/overrides-<random>.json and the newest one wins,
// so a save is never served stale from a cache. The last 10 saves are kept as backups.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { put, list, del } from '@vercel/blob';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const LOCAL_DIR = path.join(ROOT, '.local-data');
const LOCAL_FILE = path.join(LOCAL_DIR, 'overrides.json');
const token = () => process.env.BLOB_READ_WRITE_TOKEN;
// pass the token when it exists; otherwise the Blob library uses Vercel's built-in login (BLOB_STORE_ID)
const auth = () => (token() ? { token: token() } : {});

export const EMPTY = () => ({ edits: {}, added: [], hidden: [] });

// 'blob' on Vercel with storage connected, 'local' on a computer, 'missing' on Vercel without storage
export function storageMode() {
  if (token() || process.env.BLOB_STORE_ID) return 'blob';
  return process.env.VERCEL ? 'missing' : 'local';
}

let cache = { at: 0, data: null };
const TTL = 5000;

function normalize(d) {
  const o = EMPTY();
  if (d && typeof d === 'object') {
    if (d.edits && typeof d.edits === 'object') o.edits = d.edits;
    if (Array.isArray(d.added)) o.added = d.added;
    if (Array.isArray(d.hidden)) o.hidden = d.hidden;
  }
  return o;
}

const withTimeout = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error(what + ' timed out')), ms))]);

async function latestBlobs() {
  const { blobs } = await withTimeout(list({ prefix: 'content/overrides', ...auth() }), 6000, 'Blob list');
  return blobs.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));
}

export async function readOverrides({ fresh = false } = {}) {
  if (!fresh && cache.data && Date.now() - cache.at < TTL) return cache.data;
  let data = EMPTY();
  const mode = storageMode();
  try {
    if (mode === 'blob') {
      const [latest] = await latestBlobs();
      if (latest) {
        const r = await fetch(latest.url, { cache: 'no-store', signal: AbortSignal.timeout(6000) });
        if (r.ok) data = normalize(await r.json());
      }
    } else if (mode === 'local' && fs.existsSync(LOCAL_FILE)) {
      data = normalize(JSON.parse(fs.readFileSync(LOCAL_FILE, 'utf8')));
    }
  } catch (e) {
    console.error('Could not read saved edits:', e.message);
    if (cache.data) return cache.data; // keep serving the last good copy
  }
  cache = { at: Date.now(), data };
  return data;
}

export async function writeOverrides(data) {
  const clean = normalize(data);
  const mode = storageMode();
  if (mode === 'missing') {
    const err = new Error('Storage is not connected. Connect a Vercel Blob store to the project (see README).');
    err.status = 503;
    throw err;
  }
  if (mode === 'blob') {
    try {
      await put('content/overrides.json', JSON.stringify(clean), {
        access: 'public', addRandomSuffix: true, contentType: 'application/json', ...auth()
      });
    } catch (e) {
      const err = new Error(/private/i.test(e.message)
        ? 'The Blob store is Private. Create it again and choose Public access.'
        : 'Could not save: ' + e.message);
      err.status = 502;
      throw err;
    }
    // keep the newest 10 saves as backups, delete older ones
    latestBlobs().then(b => b.length > 10 && del(b.slice(10).map(x => x.url), auth())).catch(() => {});
  } else {
    fs.mkdirSync(LOCAL_DIR, { recursive: true });
    fs.writeFileSync(LOCAL_FILE, JSON.stringify(clean, null, 2));
  }
  cache = { at: Date.now(), data: clean };
  return clean;
}

// how the admin panel uploads lecture files:
// 'client' = browser → Vercel Blob directly (any size), 'server' = through this server (max ~4 MB), 'local' = computer
export function uploadMode() {
  const m = storageMode();
  if (m === 'blob') return token() ? 'client' : 'server';
  return m === 'local' ? 'local' : 'none';
}

export async function saveFile(name, body, contentType) {
  const r = await put('lectures/' + name, body, { access: 'public', addRandomSuffix: true, contentType, ...auth() });
  return r.url;
}
