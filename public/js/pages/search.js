import { api } from '../api.js';
import { esc } from '../util.js';
import { t } from '../i18n.js';

export async function renderSearch(app, q) {
  document.getElementById('search-input').value = q;
  const hits = q ? await api.search(q) : [];
  const mark = s => esc(s).replace(new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), m => `<mark>${m}</mark>`);
  app.innerHTML = `
    <div class="module-head fade-in"><div class="crumbs"><a href="#/">${t('nav.home')}</a> / ${t('search.page')}</div><h1>${t('search.title', { q: esc(q) })}</h1>
    <p class="muted">${t('search.count', { n: hits.length })}</p></div>
    ${hits.map(h => `<a class="hit fade-in" style="--accent:${h.color}" href="#/module/${h.module}?s=${h.example ? 'examples' : 'sec-' + h.section}">
      <small>${esc(h.moduleTitle)}${h.example ? ' · ' + t('search.example') : ''}</small><h3 style="margin:4px 0">${esc(h.title)}</h3><div class="muted">${mark(h.snippet)}</div></a>`).join('') || `<div class="card muted">${t('search.none')}</div>`}`;
}
