// =============================================================
//  Question pool and randomized quizzes.
//  Pool per lecture = course questions (quizzes.js)
//                   + exam question banks (questionBank.js, English)
//                   + questions from references (extraQuestions.js)
//  Each attempt draws a random subset and shuffles the options.
//  The answer key stays on the server (quiz_sessions table).
// =============================================================
import crypto from 'node:crypto';
import { quizzes } from '../data/quizzes.js';
import { questionBank } from '../data/questionBank.js';
import { extraQuestions } from '../data/extraQuestions.js';
import { arQuizzes } from '../data/ar.js';
import { modules } from '../data/modules.js';

const COURSE_SRC = { en: 'Course lectures', ar: 'محاضرات المادة' };

const pool = [];
for (const [moduleId, list] of Object.entries(quizzes)) {
  list.forEach((item, i) => {
    const ar = arQuizzes[moduleId]?.[i];
    pool.push({
      uid: `c-${moduleId}-${i}`, module: moduleId, level: 'easy', kind: 'course', source: COURSE_SRC, answer: item.answer,
      en: { q: item.q, options: item.options, explain: item.explain },
      ar: ar ? { q: ar[0], options: ar[1], explain: ar[2] } : null
    });
  });
}
for (const b of questionBank) {
  pool.push({
    uid: `b-${b.source.endsWith('2') ? 2 : 1}-${b.n}`, module: b.module, level: b.level, kind: 'bank',
    source: { en: b.source, ar: b.source.replace('Question Bank Part', 'بنك الأسئلة جزء') }, answer: b.answer,
    en: { q: b.q, options: b.options, explain: b.explain }, ar: null
  });
}
extraQuestions.forEach((x, i) => {
  pool.push({
    uid: `x-${i}`, module: x.module, level: x.level, kind: 'reference', source: { en: x.source, ar: x.source }, answer: x.answer,
    en: { q: x.en[0], options: x.en[1], explain: x.en[2] },
    ar: { q: x.ar[0], options: x.ar[1], explain: x.ar[2] }
  });
});

const byUid = new Map(pool.map(p => [p.uid, p]));
const LEVELS = ['easy', 'medium', 'hard'];

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function poolFor(moduleId, level = 'all') {
  return pool.filter(p => (moduleId === 'all' || p.module === moduleId) && (level === 'all' || p.level === level));
}

export function poolStats(moduleId) {
  const list = poolFor(moduleId);
  const count = k => list.filter(p => p.kind === k).length;
  return {
    total: list.length,
    levels: Object.fromEntries(LEVELS.map(l => [l, list.filter(p => p.level === l).length])),
    course: count('course'), bank: count('bank'), reference: count('reference')
  };
}

export function overview() {
  return modules.map(m => ({ id: m.id, number: m.number, title: m.title, titleAr: m.titleAr, color: m.color, icon: m.icon, ...poolStats(m.id) }))
    .concat([{ id: 'all', number: 0, title: 'Mixed exam: all lectures', titleAr: 'امتحان شامل لكل المحاضرات', ...poolStats('all') }]);
}

function textFor(p, lang) {
  if (lang === 'ar' && p.ar) return { ...p.ar, translated: true };
  return { ...p.en, translated: lang !== 'ar' };
}

// Draw a new random attempt. Returns { session, questions } where session
// is stored in the DB and questions are safe to send to the browser.
export function drawQuiz(moduleId, { count = 10, level = 'all', lang = 'en' } = {}) {
  if (moduleId !== 'all' && !modules.some(m => m.id === moduleId)) return null;
  if (!['all', ...LEVELS].includes(level)) level = 'all';
  const candidates = poolFor(moduleId, level);
  if (!candidates.length) return null;
  const n = Math.max(1, Math.min(Number(count) || 10, 40, candidates.length));
  // for a mixed exam, spread the draw across lectures
  const picked = shuffle(candidates).slice(0, n);
  const items = picked.map(p => ({ uid: p.uid, perm: shuffle(p.en.options.map((_, i) => i)) }));
  const questions = items.map((it, idx) => {
    const p = byUid.get(it.uid);
    const t = textFor(p, lang);
    return {
      id: idx, q: t.q, options: it.perm.map(i => t.options[i]), level: p.level, kind: p.kind,
      source: p.source[lang === 'ar' ? 'ar' : 'en'], module: p.module, originalLanguage: !t.translated
    };
  });
  // The attempt (question ids + option order) travels as a token, so grading needs
  // no database and works after a server restart. The answers stay on the server.
  const attemptId = Buffer.from(JSON.stringify({ m: moduleId, i: items.map(it => [it.uid, it.perm]) })).toString('base64url');
  return { attemptId, moduleId, items, questions, poolSize: candidates.length };
}

// Reads an attempt token back. Returns null if it is malformed or unknown.
export function readAttempt(token, moduleId) {
  try {
    const d = JSON.parse(Buffer.from(String(token || ''), 'base64url').toString('utf8'));
    if (d.m !== moduleId || !Array.isArray(d.i) || !d.i.length || d.i.length > 40) return null;
    const items = d.i.map(([uid, perm]) => ({ uid, perm }));
    const ok = items.every(it => {
      const p = byUid.get(it.uid);
      return p && Array.isArray(it.perm) && it.perm.length === p.en.options.length && [...it.perm].sort().every((v, k) => v === k);
    });
    return ok ? items : null;
  } catch { return null; }
}

// Grade an attempt. items = stored [{uid, perm}], answers = {displayIndex: chosenDisplayedOption}
export function gradeAttempt(items, answers = {}, lang = 'en') {
  const details = items.map((it, idx) => {
    const p = byUid.get(it.uid);
    const t = textFor(p, lang);
    const correct = it.perm.indexOf(p.answer);
    const raw = answers[idx];
    const chosen = raw === undefined || raw === null || raw === '' ? null : Number(raw);
    return { id: idx, chosen, correct, isCorrect: chosen === correct, explain: t.explain, source: p.source[lang === 'ar' ? 'ar' : 'en'], level: p.level };
  });
  const score = details.filter(d => d.isCorrect).length;
  return { score, total: details.length, percent: Math.round(100 * score / details.length), details };
}

export const poolSize = pool.length;
