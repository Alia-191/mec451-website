import { api } from '../api.js';
import { mountCarousel } from '../three/carousel.js';
import { esc } from '../util.js';
import { t, isAr } from '../i18n.js';

// background of the showcase changes with each lecture (palette colours)
const SLIDE_BG = ['#19212C', '#253022', '#541717', '#2C1F16', '#AD8F6B', '#0C0C0C'];

export async function renderHome(app) {
  const course = await api.course();
  const mods = course.modules;
  document.title = isAr() ? `${course.titleAr} · MEC451` : `${course.title} · MEC451`;
  app.innerHTML = `
  <section class="showcase" id="showcase">
    <div class="wordmark" aria-hidden="true">MEC&nbsp;451<span>.</span></div>
    <div class="showcase-sub">${esc(isAr() ? course.titleAr : course.title)}</div>
    <div class="carousel" id="carousel" title="${t('home.dragHint')}"></div>
    <button class="car-arrow prev" id="car-prev" type="button" aria-label="${t('home.prev')}">‹</button>
    <button class="car-arrow next" id="car-next" type="button" aria-label="${t('home.next')}">›</button>
    <div class="slide-info" id="slide-info"></div>
    <div class="dots" id="dots">${mods.map((m, i) => `<button type="button" data-i="${i}" aria-label="${esc(m.title)}"></button>`).join('')}</div>
  </section>`;

  const show = document.getElementById('showcase');
  const info = document.getElementById('slide-info');
  const dots = [...document.querySelectorAll('#dots button')];
  const onChange = i => {
    const m = mods[i];
    const bg = SLIDE_BG[i % SLIDE_BG.length];
    show.style.setProperty('--slide-bg', bg);
    show.classList.toggle('light-slide', bg === '#AD8F6B');
    dots.forEach((d, j) => d.classList.toggle('active', j === i));
    info.innerHTML = `
      <div class="slide-num">${String(m.number).padStart(2, '0')} <small>/ ${String(mods.length).padStart(2, '0')}</small></div>
      <h2>${m.icon} ${esc(m.title)}</h2>
      <p>${esc(m.summary)}</p>
      <div class="slide-actions">
        <a class="btn" href="#/module/${m.id}">${t('home.open')}</a>
        <a class="btn ghost" href="#/quiz/${m.id}">${t('nav.quiz')}</a>
        <a class="btn ghost" href="#/formulas?s=f-${m.id}">${t('nav.formulas')}</a>
      </div>`;
    info.classList.remove('swap'); void info.offsetWidth; info.classList.add('swap');
  };
  const car = mountCarousel(document.getElementById('carousel'), mods, {
    onChange,
    onOpen: i => { location.hash = `#/module/${mods[i].id}`; }
  });
  // arrows follow the reading direction
  const rtl = isAr();
  document.getElementById('car-prev').addEventListener('click', () => (rtl ? car.next() : car.prev()));
  document.getElementById('car-next').addEventListener('click', () => (rtl ? car.prev() : car.next()));
  dots.forEach(d => d.addEventListener('click', () => car.go(Number(d.dataset.i))));
  if (!car.go.length) onChange(0);
  const keys = e => {
    if (!document.body.contains(show)) return removeEventListener('keydown', keys);
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowRight') car.next();
    if (e.key === 'ArrowLeft') car.prev();
  };
  addEventListener('keydown', keys);
}
