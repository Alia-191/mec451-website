// Thin client for the backend REST API. Every content request carries ?lang=.
// Progress lives in the browser (see progress-store.js).
import { lang } from './i18n.js';
import { progressStore } from './progress-store.js';

const withLang = url => url + (url.includes('?') ? '&' : '?') + 'lang=' + lang;

async function request(method, url, body) {
  const res = await fetch(withLang(url), {
    method,
    headers: { 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

const cache = new Map();
const cached = url => {
  const key = lang + ' ' + url;
  if (!cache.has(key)) cache.set(key, request('GET', url).catch(e => { cache.delete(key); throw e; }));
  return cache.get(key);
};

export const clearApiCache = () => cache.clear();

const enc = encodeURIComponent;
export const api = {
  course: () => cached('/api/course'),
  module: id => cached(`/api/modules/${enc(id)}`),
  formulas: () => cached('/api/formulas'),
  calculators: () => cached('/api/calculators'),
  calc: (id, input) => request('POST', `/api/calculators/${enc(id)}`, input),
  search: q => request('GET', `/api/search?q=${enc(q)}`),
  quizList: () => request('GET', '/api/quiz'),
  quiz: (id, { count = 10, level = 'all' } = {}) => request('GET', `/api/quiz/${enc(id)}?count=${count}&level=${level}`),
  async submitQuiz(id, attemptId, answers) {
    const r = await request('POST', `/api/quiz/${enc(id)}`, { attemptId, answers });
    progressStore.recordQuiz(id, r.percent);
    return r;
  },
  progress: async () => progressStore.get(),
  markSection: async (moduleId, section, done) => progressStore.markSection(moduleId, section, done)
};
