import { api } from '../api.js';
import { esc } from '../util.js';
import { t, isAr } from '../i18n.js';

const groupNamesEn = {
  'heat-transfer': '1 · Heat transfer', 'building-science': '2 · Building science', 'acoustics-solar': '3 · Acoustics',
  'water-supply': '4 · Water supply', 'solar-water-heating': '5 · Solar water heating', 'psychrometry': '7 · Psychrometry',
  'ac-processes': '8 · AC processes', 'ventilation-loads': '9 · Ventilation', 'cooling-load': '10 · Cooling load'
};
const groupNamesAr = {
  'heat-transfer': '1 · انتقال الحرارة', 'building-science': '2 · علوم المباني', 'acoustics-solar': '3 · الصوتيات',
  'water-supply': '4 · إمداد المياه', 'solar-water-heating': '5 · التسخين الشمسي', 'psychrometry': '7 · السيكرومترية',
  'ac-processes': '8 · عمليات التكييف', 'ventilation-loads': '9 · التهوية', 'cooling-load': '10 · حمل التبريد'
};

export async function renderCalculators(app, selected, query) {
  const list = await api.calculators();
  const current = list.find(c => c.id === selected) || list[0];
  const groups = {};
  list.forEach(c => (groups[c.module] ||= []).push(c));

  app.innerHTML = `
    <div class="module-head fade-in">
      <div class="crumbs"><a href="#/">${t('nav.home')}</a> / ${t('nav.calculators')}</div>
      <h1>${t('calc.title')}</h1>
      <p class="muted">${t('calc.lead')} <code dir="ltr">POST /api/calculators/:id</code></p>
    </div>
    <div class="calc-layout">
      <nav class="calc-list">
        ${Object.entries(groups).map(([g, cs]) => `<h4>${esc((isAr() ? groupNamesAr : groupNamesEn)[g] || g)}</h4>${cs.map(c => `<button type="button" data-id="${c.id}" class="${c.id === current.id ? 'active' : ''}">${esc(c.title)}</button>`).join('')}`).join('')}
      </nav>
      <div class="card fade-in" id="calc-card" style="--accent:#8FA5BF"></div>
    </div>`;

  app.querySelector('.calc-list').addEventListener('click', e => {
    const b = e.target.closest('button[data-id]'); if (b) location.hash = `#/calculators/${b.dataset.id}`;
  });

  const card = document.getElementById('calc-card');
  const preset = Object.fromEntries(query ? [...query.entries()].filter(([k]) => k !== 's') : []);
  card.innerHTML = `
    <h2>${esc(current.title)}</h2>
    <p class="muted">${esc(current.description)}</p>
    <form class="calc-form" id="calc-form" dir="ltr">
      ${current.inputs.map(f => `<label>${esc(f.label)}${f.unit ? ` <span>(${esc(f.unit)})</span>` : ''}
        <input name="${f.key}" type="number" step="${f.step ?? 'any'}" value="${esc(preset[f.key] ?? f.default)}" ${f.min !== undefined ? `min="${f.min}"` : ''} required /></label>`).join('')}
    </form>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" id="calc-run" type="button">${t('calc.run')}</button>
      <button class="btn ghost" id="calc-reset" type="button">${t('calc.reset')}</button>
    </div>
    <div id="calc-out"></div>`;

  const form = document.getElementById('calc-form'), outEl = document.getElementById('calc-out');
  const run = async () => {
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const r = await api.calc(current.id, data);
      const max = r.breakdown ? Math.max(...Object.values(r.breakdown)) : 0;
      outEl.innerHTML = `
        <div class="results" dir="ltr">${r.results.map(x => `<div class="result"><small>${esc(x.label)}</small><b>${esc(typeof x.value === 'number' ? x.value.toLocaleString('en-US', { maximumFractionDigits: 5 }) : x.value)}</b><em>${esc(x.unit)}</em></div>`).join('')}</div>
        ${r.breakdown ? `<div class="bars" dir="ltr"><h4 style="margin:10px 0 4px">${t('calc.breakdown')}</h4>${Object.entries(r.breakdown).map(([k, v]) => `<div class="row"><span>${esc(k)}</span><i style="width:${(100 * v / max).toFixed(1)}%"></i><span>${v.toFixed(2)}</span></div>`).join('')}</div>` : ''}
        <div class="calc-steps" dir="ltr"><b>${t('calc.steps')}</b>${r.steps.map(s => `<div>› ${esc(s)}</div>`).join('')}</div>`;
    } catch (e) {
      outEl.innerHTML = `<div class="error" style="margin-top:12px">${esc(e.message)}</div>`;
    }
  };
  document.getElementById('calc-run').addEventListener('click', run);
  form.addEventListener('submit', e => { e.preventDefault(); run(); });
  form.addEventListener('input', () => { clearTimeout(form._t); form._t = setTimeout(run, 350); });
  document.getElementById('calc-reset').addEventListener('click', () => {
    current.inputs.forEach(f => { form.elements[f.key].value = f.default; }); run();
  });
  run();
}
