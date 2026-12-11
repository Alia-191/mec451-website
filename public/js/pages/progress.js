import { api } from '../api.js';
import { progressStore } from '../progress-store.js';
import { esc, toast } from '../util.js';
import { t } from '../i18n.js';

export async function renderProgress(app) {
  const [course, p] = await Promise.all([api.course(), api.progress()]);
  const totalSec = course.modules.reduce((a, m) => a + m.sectionCount, 0);
  const doneSec = course.modules.reduce((a, m) => a + (p.completed[m.id] || []).length, 0);
  const pct = Math.round(100 * doneSec / totalSec);
  const quizzesTaken = Object.values(p.quizzes).reduce((a, q) => a + q.attempts, 0);
  const titleOf = id => course.modules.find(m => m.id === id)?.title || (id === 'all' ? t('quiz.mixed') : id);
  app.innerHTML = `
    <div class="module-head fade-in"><div class="crumbs"><a href="#/">${t('nav.home')}</a> / ${t('prog.title')}</div><h1>${t('prog.title')}</h1>
    <p class="muted">${t('prog.lead')}</p></div>
    <div class="grid cols-2">
      <div class="card" style="--accent:#8AA37A">
        <h3>${t('prog.overall', { n: pct })}</h3>
        <div class="progress-bar" style="height:12px"><i style="width:${pct}%"></i></div>
        <p class="muted">${t('prog.count', { d: doneSec, t: totalSec })}</p>
      </div>
      <div class="card" style="--accent:#C9A97E">
        <h3>${t('prog.quizSummary', { n: quizzesTaken })}</h3>
        <p class="muted">${t('prog.localNote')}</p>
        <button class="btn small ghost" id="reset-btn" type="button">${t('prog.reset')}</button>
      </div>
    </div>
    <div class="card" style="margin-top:18px">
      <table class="table">
        <tr><th>${t('lecture')}</th><th>${t('prog.topicsRead')}</th><th>${t('prog.quizBest')}</th><th>${t('prog.attempts')}</th><th></th></tr>
        ${course.modules.map(m => {
          const d = (p.completed[m.id] || []).length, q = p.quizzes[m.id];
          return `<tr style="--accent:${m.color}"><td>${m.icon} ${m.number}. ${esc(m.title)}</td>
            <td style="min-width:160px"><div class="progress-bar"><i style="width:${Math.round(100 * d / m.sectionCount)}%"></i></div><small class="muted">${d}/${m.sectionCount}</small></td>
            <td>${q ? q.best + '%' : '–'}</td><td>${q ? q.attempts : 0}</td>
            <td><a href="#/module/${m.id}">${t('prog.open')}</a> · <a href="#/quiz/${m.id}">${t('prog.quiz')}</a></td></tr>`;
        }).join('')}
      </table>
    </div>
    ${p.history?.length ? `<div class="card" style="margin-top:18px"><h3>${t('prog.history')}</h3><table class="table">${p.history.map(h => `<tr><td>${esc(titleOf(h.module_id))}</td><td>${h.percent}%</td><td class="muted" dir="ltr">${esc(h.created_at)}</td></tr>`).join('')}</table></div>` : ''}`;
  let armed = false;
  document.getElementById('reset-btn').addEventListener('click', e => {
    if (!armed) { armed = true; e.target.textContent = t('prog.resetConfirm'); return; }
    progressStore.reset(); toast(t('prog.resetDone')); renderProgress(app);
  });
}
