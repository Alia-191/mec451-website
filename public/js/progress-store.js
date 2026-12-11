// Student progress is saved in the browser (localStorage), on the student's own
// device. It survives closing the site and server restarts, and needs no database,
// so the site runs on any free host.
const KEY = 'mec451-progress';

function read() {
  try {
    const p = JSON.parse(localStorage.getItem(KEY));
    if (p && typeof p === 'object') return { completed: p.completed || {}, quizzes: p.quizzes || {}, history: p.history || [] };
  } catch { /* corrupted: start again */ }
  return { completed: {}, quizzes: {}, history: [] };
}
const write = p => localStorage.setItem(KEY, JSON.stringify(p));
const now = () => new Date().toISOString().slice(0, 16).replace('T', ' ');

export const progressStore = {
  get: read,
  markSection(moduleId, section, done) {
    const p = read();
    const set = new Set(p.completed[moduleId] || []);
    done ? set.add(section) : set.delete(section);
    p.completed[moduleId] = [...set].sort((a, b) => a - b);
    write(p); return p;
  },
  recordQuiz(moduleId, percent) {
    const p = read();
    const q = p.quizzes[moduleId] || { attempts: 0, best: 0 };
    p.quizzes[moduleId] = { attempts: q.attempts + 1, best: Math.max(q.best, percent), last: percent, at: now() };
    p.history.unshift({ module_id: moduleId, percent, created_at: now() });
    p.history = p.history.slice(0, 20);
    write(p); return p;
  },
  reset() { localStorage.removeItem(KEY); }
};
