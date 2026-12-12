import { Router } from 'express';
import { course } from '../data/modules.js';
import { getModules } from '../lib/content.js';
import { arModules, arCalculators } from '../data/ar.js';
import { summaries, summaryFor } from '../data/summaries.js';
import { listCalculators, runCalculator } from '../lib/calculators.js';
import { drawQuiz, gradeAttempt, readAttempt, overview as quizOverview, poolStats } from '../lib/quizPool.js';

const api = Router();
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// ?lang=ar returns Arabic text (formulas and solution steps are shared)
const langOf = req => (req.query.lang === 'ar' ? 'ar' : 'en');

function localizeModule(m, lang) {
  if (lang !== 'ar') return { ...m, _ar: undefined };
  const t = m._ar || arModules[m.id];
  if (!t) return m;
  return {
    ...m,
    _ar: undefined,
    title: m.titleAr || m.title,
    titleEn: m.title,
    summary: t.summary || m.summary,
    sections: m.sections.map((s, i) => {
      const [title, points] = t.sections?.[i] || [];
      return { ...s, title: title || s.title, points: points?.length ? points : s.points };
    }),
    examples: m.examples.map((e, i) => {
      const [title, problem, answer] = t.examples?.[i] || [];
      return { ...e, title: title || e.title, problem: problem || e.problem, answer: answer || e.answer };
    }),
    questions: m.questions.map((q, i) => t.questions?.[i] || q)
  };
}

// ---- course content -------------------------------------------
api.get('/course', wrap(async (req, res) => {
  const lang = langOf(req);
  const modules = await getModules();
  res.json({
    ...course,
    modules: modules.map(raw => {
      const m = localizeModule(raw, lang);
      return {
        id: m.id, number: m.number, title: m.title, titleAr: raw.titleAr, titleEn: raw.title, color: m.color, icon: m.icon, summary: m.summary,
        sectionCount: m.sections.length, exampleCount: m.examples.length,
        quizCount: poolStats(m.id).total, formulaCount: summaries[m.id]?.items.length || 0
      };
    })
  });
}));

api.get('/modules/:id', wrap(async (req, res) => {
  const modules = await getModules();
  const raw = modules.find(m => m.id === req.params.id);
  if (!raw) return res.status(404).json({ error: 'Module not found' });
  const idx = modules.indexOf(raw);
  res.json({
    ...localizeModule(raw, langOf(req)),
    formulaSummary: summaryFor(raw.id, langOf(req)),
    quizPool: poolStats(raw.id),
    prev: modules[idx - 1]?.id || null, next: modules[idx + 1]?.id || null
  });
}));

// Formula sheet: the curated summary of each lecture
api.get('/formulas', wrap(async (req, res) => {
  const lang = langOf(req);
  const modules = await getModules();
  res.json(modules.filter(m => summaries[m.id]).map(m => ({
    id: m.id, number: m.number, title: lang === 'ar' ? m.titleAr : m.title, color: m.color, icon: m.icon,
    ...summaryFor(m.id, lang)
  })));
}));

api.get('/summaries/:id', (req, res) => {
  const s = summaryFor(req.params.id, langOf(req));
  if (!s) return res.status(404).json({ error: 'No summary for this module' });
  res.json(s);
});

api.get('/search', wrap(async (req, res) => {
  const lang = langOf(req);
  const modules = await getModules();
  const q = String(req.query.q || '').trim().toLowerCase();
  if (q.length < 2) return res.json([]);
  const hits = [];
  for (const raw of modules) {
    // search both languages, show results in the chosen one
    const views = [localizeModule(raw, lang), localizeModule(raw, lang === 'ar' ? 'en' : 'ar')];
    const shown = views[0];
    const seen = new Set();
    for (const m of views) {
      m.sections.forEach((s, i) => {
        const text = [s.title, ...s.points, ...(s.formulas || []).map(f => f.label)].join(' ');
        const pos = text.toLowerCase().indexOf(q);
        if (pos >= 0 && !seen.has('s' + i)) {
          seen.add('s' + i);
          const src = m === shown ? text : [shown.sections[i].title, ...shown.sections[i].points].join(' ');
          const at = m === shown ? pos : 0;
          const start = Math.max(0, at - 60);
          hits.push({ module: raw.id, moduleTitle: shown.title, color: raw.color, section: i, title: shown.sections[i].title, snippet: (start ? '…' : '') + src.slice(start, at + q.length + 110) + '…' });
        }
      });
      m.examples.forEach((e, i) => {
        if ((e.title + ' ' + e.problem).toLowerCase().includes(q) && !seen.has('e' + i)) {
          seen.add('e' + i);
          const se = shown.examples[i];
          hits.push({ module: raw.id, moduleTitle: shown.title, color: raw.color, example: true, title: se.title, snippet: se.problem.slice(0, 160) + '…' });
        }
      });
    }
  }
  res.json(hits.slice(0, 40));
}));

// ---- calculators ----------------------------------------------
api.get('/calculators', (req, res) => {
  const list = listCalculators();
  if (langOf(req) !== 'ar') return res.json(list);
  res.json(list.map(c => {
    const t = arCalculators[c.id];
    return t ? { ...c, title: t[0], description: t[1] } : c;
  }));
});
api.post('/calculators/:id', (req, res) => {
  const out = runCalculator(req.params.id, req.body || {});
  if (out.error) return res.status(out.status || 400).json({ error: out.error });
  res.json(out);
});

// ---- quizzes (random draw from the question pool) ---------------
api.get('/quiz', (req, res) => res.json(quizOverview()));

api.get('/quiz/:moduleId', (req, res) => {
  const lang = langOf(req);
  const q = drawQuiz(req.params.moduleId, { count: req.query.count, level: req.query.level || 'all', lang });
  if (!q) return res.status(404).json({ error: 'No questions for this selection' });
  res.json({ attemptId: q.attemptId, moduleId: q.moduleId, poolSize: q.poolSize, stats: poolStats(q.moduleId), questions: q.questions });
});

api.post('/quiz/:moduleId', (req, res) => {
  const items = readAttempt(req.body?.attemptId, req.params.moduleId);
  if (!items) return res.status(400).json({ error: 'This quiz attempt is not valid. Start a new quiz.' });
  res.json(gradeAttempt(items, req.body?.answers || {}, langOf(req)));
});

// Student progress is kept in the browser (localStorage), not on the server.

api.use((req, res) => res.status(404).json({ error: 'API route not found' }));

export default api;
