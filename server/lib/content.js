// The live list of lectures: the built-in lectures (server/data/modules.js)
// with the doctor's saved edits, hidden lectures removed, and added lectures at the end.
import { modules as baseModules } from '../data/modules.js';
import { arModules } from '../data/ar.js';
import { readOverrides } from './store.js';

const str = (v, max = 4000) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
const lines = (v, max = 200) => (Array.isArray(v) ? v : []).map(x => str(x, 4000)).filter(Boolean).slice(0, max);
const COLORS = ['#C2584A', '#C9A97E', '#9C8FB5', '#7FA0B8', '#D0A15A', '#B08A6A', '#86A6A0', '#8AA37A', '#9AAFC6', '#B5605A'];

// cleans what the admin panel sends, so only known fields are stored
export function cleanLecture(input = {}, fallbackColor = COLORS[0]) {
  const color = /^#[0-9a-f]{6}$/i.test(input.color || '') ? input.color : fallbackColor;
  return {
    title: str(input.title, 200) || str(input.titleAr, 200) || 'New lecture',
    titleAr: str(input.titleAr, 200),
    icon: str(input.icon, 8) || '📘',
    color,
    summary: str(input.summary, 3000),
    summaryAr: str(input.summaryAr, 3000),
    sections: (Array.isArray(input.sections) ? input.sections : []).slice(0, 80).map(s => ({
      title: str(s?.title, 300) || str(s?.titleAr, 300) || '—',
      titleAr: str(s?.titleAr, 300),
      points: lines(s?.points),
      pointsAr: lines(s?.pointsAr),
      formulas: (Array.isArray(s?.formulas) ? s.formulas : []).slice(0, 60)
        .map(f => ({ label: str(f?.label, 200), tex: str(f?.tex, 1000) })).filter(f => f.tex)
    })),
    files: (Array.isArray(input.files) ? input.files : []).slice(0, 20)
      .map(f => ({ name: str(f?.name, 200) || 'file', url: str(f?.url, 1000) }))
      .filter(f => /^https:\/\/[\w.-]+\.blob\.vercel-storage\.com\//.test(f.url) || f.url.startsWith('/local-uploads/')),
    updatedAt: new Date().toISOString()
  };
}

// turns a saved lecture into the same shape as a built-in module
function apply(base, e) {
  return {
    ...base,
    title: e.title, titleAr: e.titleAr || e.title, icon: e.icon, color: e.color,
    summary: e.summary, summaryAr: e.summaryAr,
    sections: e.sections.map(s => ({ title: s.title, points: s.points, ...(s.formulas.length ? { formulas: s.formulas } : {}) })),
    files: e.files || [],
    edited: true,
    // Arabic text for localizeModule (examples and questions keep their built-in translation)
    _ar: {
      ...(arModules[base.id] || {}),
      summary: e.summaryAr,
      sections: e.sections.map(s => [s.titleAr, s.pointsAr])
    }
  };
}

const blank = id => ({ id, scenes: [], examples: [], questions: [], added: true });

export async function getModules() {
  const o = await readOverrides();
  const hidden = new Set(o.hidden);
  const list = baseModules.filter(m => !hidden.has(m.id)).map(m => (o.edits[m.id] ? apply(m, o.edits[m.id]) : m));
  for (const a of o.added) if (a?.id && !hidden.has(a.id)) list.push(apply(blank(a.id), a));
  return list.map((m, i) => ({ ...m, number: i + 1 }));
}

export async function findLive(id) {
  return (await getModules()).find(m => m.id === id);
}

// the editable form of any lecture (built-in, edited or added), both languages
export async function editableLecture(id) {
  const o = await readOverrides({ fresh: true });
  if (o.edits[id]) return { ...o.edits[id], kind: 'base', edited: true };
  const added = o.added.find(a => a.id === id);
  if (added) return { ...added, kind: 'added' };
  const m = baseModules.find(x => x.id === id);
  if (!m) return null;
  const ar = arModules[id] || {};
  return {
    kind: 'base', edited: false,
    title: m.title, titleAr: m.titleAr || '', icon: m.icon, color: m.color,
    summary: m.summary, summaryAr: ar.summary || m.summaryAr || '',
    sections: m.sections.map((s, i) => ({
      title: s.title, titleAr: ar.sections?.[i]?.[0] || '',
      points: s.points, pointsAr: ar.sections?.[i]?.[1] || [],
      formulas: s.formulas || []
    })),
    files: []
  };
}

export { baseModules, COLORS };
