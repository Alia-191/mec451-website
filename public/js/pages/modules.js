import { api } from '../api.js';
import { esc, tilt } from '../util.js';
import { t, isAr } from '../i18n.js';

export function moduleCard(m, done = null) {
  const pct = done === null ? null : Math.round(100 * done / Math.max(1, m.sectionCount));
  const other = isAr() ? m.titleEn : m.titleAr;
  return `<a class="module-card fade-in" data-tilt href="#/module/${m.id}" style="--accent:${m.color}">
    <span class="num">${String(m.number).padStart(2, '0')}</span>
    <span class="icon">${m.icon}</span>
    <h3>${esc(m.title)}</h3>
    <div class="other-lang" dir="${isAr() ? 'ltr' : 'rtl'}">${esc(other)}</div>
    <p>${esc(m.summary)}</p>
    <div class="meta"><span class="pill">${t('pill.topics', { n: m.sectionCount })}</span><span class="pill">${t('pill.examples', { n: m.exampleCount })}</span>${m.quizCount ? `<span class="pill">${t('pill.questions', { n: m.quizCount })}</span>` : ''}</div>
    ${pct === null ? '' : `<div class="progress-bar" title="${t('read.pct', { n: pct })}"><i style="width:${pct}%"></i></div>`}
  </a>`;
}

export async function renderModules(app) {
  const [course, prog] = await Promise.all([api.course(), api.progress().catch(() => null)]);
  app.innerHTML = `
    <div class="module-head fade-in">
      <div class="crumbs"><a href="#/">${t('nav.home')}</a> / ${t('nav.lectures')}</div>
      <h1>${t('mods.title')}</h1>
      <p class="muted">${esc(course.university)} · ${esc(course.program)} · ${t('mods.by')} ${esc(course.instructor)}</p>
    </div>
    <div class="grid auto">${course.modules.map(m => moduleCard(m, prog ? (prog.completed[m.id] || []).length : null)).join('')}</div>`;
  tilt(app);
}
