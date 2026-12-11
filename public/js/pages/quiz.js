import { api } from '../api.js';
import { esc, toast } from '../util.js';
import { t, isAr } from '../i18n.js';

const COUNTS = [5, 10, 15, 20, 30];
const LEVELS = ['all', 'easy', 'medium', 'hard'];
const titleOf = m => (isAr() ? m.titleAr || m.title : m.title);

function settingsForm(count, level, id) {
  return `<form class="quiz-settings" id="quiz-settings" data-id="${id || ''}">
    <label>${t('quiz.count')} <select name="count">${COUNTS.map(c => `<option ${c === count ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
    <label>${t('quiz.level')} <select name="level">${LEVELS.map(l => `<option value="${l}" ${l === level ? 'selected' : ''}>${t('level.' + l)}</option>`).join('')}</select></label>
    ${id ? `<button class="btn small" type="submit">${t('quiz.new')}</button>` : ''}
  </form>`;
}

export async function renderQuiz(app, id, query) {
  const count = Number(query?.get('count')) || Number(localStorage.getItem('mec451-qcount')) || 10;
  const level = LEVELS.includes(query?.get('level')) ? query.get('level') : 'all';
  const list = await api.quizList();

  if (!id) {
    const prog = await api.progress().catch(() => ({ quizzes: {} }));
    app.innerHTML = `
      <div class="module-head fade-in"><div class="crumbs"><a href="#/">${t('nav.home')}</a> / ${t('nav.quiz')}</div><h1>${t('quiz.title')}</h1>
      <p class="muted" style="max-width:900px">${t('quiz.lead')}</p>
      ${settingsForm(count, level)}</div>
      <div class="grid auto">${list.map(m => {
        const q = prog.quizzes?.[m.id];
        const mixed = m.id === 'all';
        return `<a class="module-card quiz-card${mixed ? ' mixed' : ''}" data-quiz="${m.id}" href="#/quiz/${m.id}" style="--accent:${m.color || '#C9A97E'}">
          <span class="num">${mixed ? '∑' : String(m.number).padStart(2, '0')}</span><span class="icon">${mixed ? '🎓' : m.icon}</span>
          <h3>${esc(titleOf(m))}</h3><p>${t('quiz.pool', { n: m.total })} · ${t('level.easy')} ${m.levels.easy} · ${t('level.medium')} ${m.levels.medium} · ${t('level.hard')} ${m.levels.hard}</p>
          <div class="meta">${q ? `<span class="pill">${t('quiz.best', { n: q.best })}</span><span class="pill">${t('quiz.attempts', { n: q.attempts })}</span>` : `<span class="pill">${t('quiz.notTaken')}</span>`}</div></a>`;
      }).join('')}</div>`;
    const form = document.getElementById('quiz-settings');
    app.querySelectorAll('[data-quiz]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      const fd = new FormData(form);
      localStorage.setItem('mec451-qcount', fd.get('count'));
      location.hash = `#/quiz/${a.dataset.quiz}?count=${fd.get('count')}&level=${fd.get('level')}`;
    }));
    return;
  }

  const m = list.find(x => x.id === id);
  if (!m) throw new Error('Unknown lecture');
  const quiz = await api.quiz(id, { count, level });
  const qs = quiz.questions;
  const anyEnglish = qs.some(q => q.originalLanguage);
  app.innerHTML = `
    <div style="--accent:${m.color || '#C9A97E'}">
      <div class="module-head fade-in"><div class="crumbs"><a href="#/">${t('nav.home')}</a> / <a href="#/quiz">${t('nav.quiz')}</a> / ${esc(titleOf(m))}</div>
      <h1>${m.icon || '🎓'} ${t('nav.quiz')}: ${esc(titleOf(m))}</h1>
      <p class="muted">${t('quiz.info', { n: qs.length, pool: quiz.poolSize })}<br/><small>${t('quiz.sources', { b: quiz.stats.bank, c: quiz.stats.course, r: quiz.stats.reference })}</small></p>
      ${settingsForm(count, level, id)}
      ${isAr() && anyEnglish ? `<div class="note">ℹ️ ${t('quiz.bankNote')}</div>` : ''}</div>
      <form id="quiz-form">
        ${qs.map((q, i) => `<div class="card quiz-q fade-in" data-q="${q.id}">
          <div class="q-meta"><span class="pill lvl-${q.level}">${t('level.' + q.level)}</span><span class="pill kind">${t('kind.' + q.kind)}</span>${id === 'all' ? `<span class="pill kind">${t('lecture')} ${esc(list.find(x => x.id === q.module)?.number ?? '')}</span>` : ''}</div>
          <h4 ${q.originalLanguage && isAr() ? 'dir="ltr" class="ltr-q"' : ''}>${i + 1}. ${esc(q.q)}</h4>
          <div class="options" ${q.originalLanguage && isAr() ? 'dir="ltr"' : ''}>${q.options.map((o, j) => `<label><input type="radio" name="q${q.id}" value="${j}" /> <span>${esc(o)}</span></label>`).join('')}</div>
          <div class="explain" hidden></div></div>`).join('')}
        <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn" type="submit">${t('quiz.submit')}</button><a class="btn ghost" href="${id === 'all' ? '#/quiz' : '#/module/' + id}">${id === 'all' ? t('nav.quiz') : t('quiz.back')}</a></div>
      </form>
      <div id="quiz-result" style="margin-top:20px"></div>
    </div>`;

  const newSet = () => { location.hash = `#/quiz/${id}?count=${count}&level=${level}&r=${Date.now() % 100000}`; };
  document.getElementById('quiz-settings').addEventListener('submit', e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    localStorage.setItem('mec451-qcount', fd.get('count'));
    location.hash = `#/quiz/${id}?count=${fd.get('count')}&level=${fd.get('level')}&r=${Date.now() % 100000}`;
  });

  const form = document.getElementById('quiz-form');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const answers = {};
    qs.forEach(q => { const v = form.querySelector(`input[name="q${q.id}"]:checked`); if (v) answers[q.id] = Number(v.value); });
    const missing = qs.length - Object.keys(answers).length;
    if (missing) toast(t('quiz.unanswered', { n: missing }));
    let r;
    try { r = await api.submitQuiz(id, quiz.attemptId, answers); }
    catch (err) { toast(err.message); return; }
    form.querySelector('button[type="submit"]').disabled = true;
    r.details.forEach(d => {
      const box = form.querySelector(`[data-q="${d.id}"]`);
      box.classList.add(d.isCorrect ? 'is-right' : 'is-wrong');
      box.querySelectorAll('label').forEach((l, j) => { l.classList.toggle('correct', j === d.correct); l.classList.toggle('wrong', j === d.chosen && !d.isCorrect); });
      box.querySelectorAll('input').forEach(inp => { inp.disabled = true; });
      const ex = box.querySelector('.explain'); ex.hidden = false;
      if (isAr() && qs[d.id]?.originalLanguage) ex.dir = 'ltr';
      ex.innerHTML = `${d.isCorrect ? '✔' : '✖'} ${esc(d.explain)} <small class="src">${t('quiz.source')}: ${esc(d.source)}</small>`;
    });
    const color = r.percent >= 75 ? 'var(--good)' : r.percent >= 50 ? 'var(--warn)' : 'var(--bad)';
    document.getElementById('quiz-result').innerHTML = `<div class="card" style="text-align:center">
      <div class="score-ring" style="background:conic-gradient(${color} ${r.percent * 3.6}deg, var(--track) 0)"><span>${r.percent}%</span></div>
      <h3>${t('quiz.correct', { s: r.score, t: r.total })}</h3><p class="muted">${t(r.percent >= 75 ? 'quiz.excellent' : r.percent >= 50 ? 'quiz.good' : 'quiz.retry')}</p>
      <button class="btn" id="again" type="button">${t('quiz.again')}</button></div>`;
    document.getElementById('again').addEventListener('click', newSet);
    document.getElementById('quiz-result').scrollIntoView({ behavior: 'smooth' });
    toast(t('quiz.saved'));
  });
}
