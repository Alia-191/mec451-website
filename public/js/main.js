// App entry: hash router, background particles, nav, search.
import * as THREE from 'three';
import { disposeAllScenes } from './three/kit.js';
import { renderHome } from './pages/home.js';
import { renderModules } from './pages/modules.js';
import { renderModule } from './pages/module.js';
import { renderCalculators } from './pages/calculators.js';
import { renderFormulas } from './pages/formulas.js';
import { renderQuiz } from './pages/quiz.js';
import { renderProgress } from './pages/progress.js';
import { renderSearch } from './pages/search.js';
import { renderAdmin } from './pages/admin.js';
import { esc } from './util.js';
import { t, lang, setLang, applyDocumentLang } from './i18n.js';

applyDocumentLang();

const app = document.getElementById('app');

const routes = [
  [/^\/?$/, 'home', () => renderHome(app)],
  [/^\/modules\/?$/, 'modules', () => renderModules(app)],
  [/^\/module\/([\w-]+)$/, 'modules', m => renderModule(app, m[1])],
  [/^\/calculators(?:\/([\w-]+))?$/, 'calculators', (m, q) => renderCalculators(app, m[1], q)],
  [/^\/formulas\/?$/, 'formulas', () => renderFormulas(app)],
  [/^\/quiz(?:\/([\w-]+))?$/, 'quiz', (m, q) => renderQuiz(app, m[1], q)],
  [/^\/progress\/?$/, 'progress', () => renderProgress(app)],
  [/^\/search$/, '', (m, q) => renderSearch(app, q.get('q') || '')],
  [/^\/admin(?:\/([\w-]+))?$/, '', (m, q) => renderAdmin(app, m[1], q)]
];

async function router() {
  const raw = location.hash.slice(1) || '/';
  const [p, qs] = raw.split('?');
  const query = new URLSearchParams(qs || '');
  disposeAllScenes();
  document.getElementById('nav').classList.remove('open');
  for (const [re, nav, render] of routes) {
    const m = p.match(re);
    if (!m) continue;
    document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('active', a.dataset.route === nav));
    app.innerHTML = `<div class="loading">${t('loading')}</div>`;
    try {
      await render(m, query);
    } catch (e) {
      console.error(e);
      app.innerHTML = `<div class="card error">${esc(t('error.generic', { msg: e.message }))}<br/>${t('error.server')} <code>npm start</code></div>`;
    }
    const anchor = query.get('s');
    if (anchor) document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' });
    else window.scrollTo(0, 0);
    return;
  }
  app.innerHTML = `<div class="card"><h2>${t('notfound')}</h2><p><a href="#/">${t('back.home')}</a></p></div>`;
}

window.addEventListener('hashchange', router);

// ---- language switch -----------------------------------------------
document.getElementById('lang-btn').addEventListener('click', () => {
  setLang(lang === 'ar' ? 'en' : 'ar');
  router();
});
router();

// ---- nav & search ------------------------------------------------
document.getElementById('menu-btn').addEventListener('click', () => document.getElementById('nav').classList.toggle('open'));
document.getElementById('search-form').addEventListener('submit', e => {
  e.preventDefault();
  const q = document.getElementById('search-input').value.trim();
  if (q) location.hash = `#/search?q=${encodeURIComponent(q)}`;
});

// ---- animated background (light particle field) -----------------
(function background() {
  const canvas = document.getElementById('bg-canvas');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false }); } catch { return; }
  renderer.setPixelRatio(1);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 18;
  const N = 700;
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  const palette = ['#AD8F6B', '#D6CCA8', '#8FA5BF', '#B5605A'].map(c => new THREE.Color(c));
  for (let i = 0; i < N; i++) {
    pos.set([(Math.random() - 0.5) * 50, (Math.random() - 0.5) * 30, (Math.random() - 0.5) * 30], i * 3);
    const c = palette[i % 4]; col.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.1, vertexColors: true, transparent: true, opacity: 0.5 }));
  scene.add(pts);
  const resize = () => { renderer.setSize(innerWidth, innerHeight, false); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); };
  addEventListener('resize', resize); resize();
  let mx = 0, my = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tick = () => {
    requestAnimationFrame(tick);
    if (document.hidden) return;
    if (!reduce) pts.rotation.y += 0.0006;
    camera.position.x += (mx * 3 - camera.position.x) * 0.02;
    camera.position.y += (-my * 2 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  };
  tick();
})();
