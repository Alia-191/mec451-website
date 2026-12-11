import { api } from '../api.js';
import { esc } from '../util.js';
import { t } from '../i18n.js';
import { summaryBlock } from './module.js';

export async function renderFormulas(app) {
  const mods = await api.formulas();
  app.innerHTML = `
    <div class="module-head fade-in">
      <div class="crumbs"><a href="#/">${t('nav.home')}</a> / ${t('nav.formulas')}</div>
      <h1>📐 ${t('fs.title')}</h1>
      <p class="muted">${t('fs.lead')}</p>
      <div class="jump no-print"><span class="muted">${t('fs.jump')}:</span>
        ${mods.map(m => `<a class="pill" style="--accent:${m.color}" href="#/formulas?s=f-${m.id}">${m.number}. ${esc(m.title)}</a>`).join('')}
        <button class="btn small" type="button" id="print-btn">🖨 ${t('fs.print')}</button>
      </div>
    </div>
    ${mods.map(m => `
      <section class="sheet-module card fade-in" id="f-${m.id}" style="--accent:${m.color}">
        <h2><span class="pill">${String(m.number).padStart(2, '0')}</span> ${m.icon} <a href="#/module/${m.id}">${esc(m.title)}</a></h2>
        ${summaryBlock(m)}
      </section>`).join('')}`;
  document.getElementById('print-btn').addEventListener('click', () => window.print());
}
