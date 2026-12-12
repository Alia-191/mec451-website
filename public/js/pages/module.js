import { api } from '../api.js';
import { mountScene, disposeAllScenes } from '../three/kit.js';
import { sceneTitles } from '../three/scenes.js';
import { esc, tex, toast } from '../util.js';
import { t, isAr } from '../i18n.js';

const calcLink = (e) => {
  if (!e.calc) return '';
  const q = e.calcInput ? '?' + new URLSearchParams(e.calcInput).toString() : '';
  return `<a class="btn small ghost" href="#/calculators/${e.calc}${q}">${t('mod.openCalc')}</a>`;
};

// formula summary block, also used by the formula sheet page
export function summaryBlock(s) {
  if (!s?.items?.length) return '';
  return `<div class="summary-grid">${s.items.map(f => `
      <div class="sum-item">
        <div class="sum-name">${esc(f.name)}</div>
        <div class="sum-tex" dir="ltr">${tex(f.tex, true)}</div>
        ${f.vars ? `<div class="sum-vars">${esc(f.vars)}</div>` : ''}
      </div>`).join('')}</div>
    ${s.tips?.length ? `<div class="tips"><b>💡 ${t('mod.tips')}</b><ul>${s.tips.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}`;
}

export async function renderModule(app, id) {
  const [m, prog] = await Promise.all([api.module(id), api.progress().catch(() => ({ completed: {} }))]);
  const done = new Set(prog.completed?.[id] || []);
  document.title = `${m.title} · MEC451`;
  const other = isAr() ? m.titleEn : m.titleAr;

  app.innerHTML = `
  <div style="--accent:${m.color}">
    <div class="module-head fade-in">
      <div class="crumbs"><a href="#/">${t('nav.home')}</a> / <a href="#/modules">${t('nav.lectures')}</a> / ${t('lecture')} ${m.number}</div>
      <h1><span class="n">${m.icon} ${String(m.number).padStart(2, '0')}</span> ${esc(m.title)}</h1>
      <div class="other-lang big" dir="${isAr() ? 'ltr' : 'rtl'}">${esc(other)}</div>
      ${m.summary ? `<p class="lead-box">${esc(m.summary)}</p>` : ''}
    </div>

    ${m.files?.length ? `<div class="lecture-files">${m.files.map(f => `<a class="btn ghost" href="${esc(f.url)}" target="_blank" rel="noopener" download>📄 ${t('mod.download')} · ${esc(f.name)}</a>`).join('')}</div>` : ''}

    ${m.scenes.length ? `<div class="scene-tabs" id="scene-tabs">
      ${m.scenes.map((s, i) => `<button type="button" data-scene="${s}" class="${i ? '' : 'active'}">${esc(sceneTitles[s] || s)}</button>`).join('')}
    </div>
    <div class="scene-wrap" id="scene" dir="ltr"></div>` : ''}

    <div class="layout" style="margin-top:28px">
      <aside class="toc">
        ${m.formulaSummary ? `<a href="#/module/${id}?s=summary" class="toc-summary">📐 ${t('mod.summary')}</a>` : ''}
        <h4>${t('mod.topics')}</h4>
        ${m.sections.map((s, i) => `<a href="#/module/${id}?s=sec-${i}" class="${done.has(i) ? 'done' : ''}" data-toc="${i}">${esc(s.title)}</a>`).join('')}
        ${m.examples.length || m.questions.length || m.quizPool?.total ? `<h4>${t('mod.practice')}</h4>` : ''}
        ${m.examples.length ? `<a href="#/module/${id}?s=examples">${t('mod.examples')} (${m.examples.length})</a>` : ''}
        ${m.questions.length ? `<a href="#/module/${id}?s=questions">${t('mod.questions')}</a>` : ''}
        ${m.quizPool?.total ? `<a href="#/quiz/${id}">${t('mod.takeQuiz')}</a>` : ''}
      </aside>
      <div>
        ${m.formulaSummary ? `
          <section class="content-section fade-in" id="summary">
            <div class="card summary-card">
              <h3>📐 ${t('mod.summary')} <a class="btn small ghost" href="#/formulas?s=f-${id}">${t('nav.formulas')}</a></h3>
              <p class="muted" style="margin-top:0">${t('mod.summaryHint')}</p>
              ${summaryBlock(m.formulaSummary)}
            </div>
          </section>` : ''}

        ${m.sections.map((s, i) => `
          <section class="content-section fade-in" id="sec-${i}">
            <div class="card">
              <h3>${esc(s.title)}
                <label class="check"><input type="checkbox" data-sec="${i}" ${done.has(i) ? 'checked' : ''}/> ${t('mod.markDone')}</label>
              </h3>
              <ul>${s.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>
              ${s.formulas?.length ? `<div class="formulas">${s.formulas.map(f => `<div class="formula"><div class="f-label">${esc(f.label)}</div><div class="f-tex" dir="ltr">${tex(f.tex, true)}</div></div>`).join('')}</div>` : ''}
            </div>
          </section>`).join('')}

        ${m.examples.length ? `
          <section class="content-section" id="examples">
            <div class="section-title" style="margin-top:20px"><h2>${t('mod.examples')}</h2><span class="muted">${t('mod.examplesHint')}</span></div>
            ${m.examples.map(e => `
              <div class="card example fade-in" style="margin-bottom:14px">
                <h3 style="font-size:1.05rem">${esc(e.title)}</h3>
                <p class="problem">${esc(e.problem)}</p>
                <details class="reveal"><summary>${t('mod.showSolution')}</summary>
                  <div class="steps" dir="ltr">${e.steps.map(s => `<div>${tex(s, true)}</div>`).join('')}</div>
                  <span class="answer">✔ ${esc(e.answer)}</span>
                </details>
                <div style="margin-top:10px">${calcLink(e)}</div>
              </div>`).join('')}
          </section>` : ''}

        ${m.questions.length ? `
          <section class="content-section questions" id="questions">
            <div class="card"><h3>${t('mod.questions')}</h3><ol>${m.questions.map(q => `<li>${esc(q)}</li>`).join('')}</ol>
            <a class="btn" href="#/quiz/${id}" style="margin-top:10px">${t('mod.takeQuizN', { n: m.number })}</a></div>
          </section>` : m.quizPool?.total ? `<a class="btn" href="#/quiz/${id}">${t('mod.takeQuizN', { n: m.number })}</a>` : ''}

        <div class="pager">
          ${m.prev ? `<a class="btn ghost" href="#/module/${m.prev}">${t('mod.prev')}</a>` : '<span></span>'}
          ${m.next ? `<a class="btn" href="#/module/${m.next}">${t('mod.next')}</a>` : `<a class="btn" href="#/progress">${t('mod.seeProgress')}</a>`}
        </div>
      </div>
    </div>
  </div>`;

  const stage = document.getElementById('scene');
  if (!stage) return wireChecks();
  const show = name => {
    disposeAllScenes();
    stage.innerHTML = '';
    mountScene(stage, name, { accent: m.color, title: sceneTitles[name] });
  };
  show(m.scenes[0]);
  document.getElementById('scene-tabs').addEventListener('click', e => {
    const b = e.target.closest('button[data-scene]'); if (!b) return;
    document.querySelectorAll('#scene-tabs button').forEach(x => x.classList.toggle('active', x === b));
    show(b.dataset.scene);
  });

  wireChecks();
  function wireChecks() {
  app.querySelectorAll('input[data-sec]').forEach(cb => cb.addEventListener('change', async () => {
    const i = Number(cb.dataset.sec);
    try {
      await api.markSection(id, i, cb.checked);
      app.querySelector(`[data-toc="${i}"]`)?.classList.toggle('done', cb.checked);
      toast(t(cb.checked ? 'mod.saved' : 'mod.unsaved'));
    } catch (err) { cb.checked = !cb.checked; toast(t('mod.saveFail') + err.message); }
  }));
  }
}
