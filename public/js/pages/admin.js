// Doctor-only panel: #/admin
// Log in → list of lectures → edit a lecture, upload its file (PDF / PowerPoint)
// and fill the content from it automatically, or add a new lecture.
import { esc, tex, toast } from '../util.js';
import { isAr } from '../i18n.js';
import { clearApiCache } from '../api.js';

const L = (en, ar) => (isAr() ? ar : en);
const KEY = 'mec451-admin';
const getToken = () => {
  try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); return s && s.expires > Date.now() ? s.token : null; } catch { return null; }
};
const logout = () => { localStorage.removeItem(KEY); location.hash = '#/admin'; };

async function call(method, url, body) {
  const res = await fetch('/api/admin' + url, {
    method,
    headers: { 'content-type': 'application/json', ...(getToken() ? { authorization: 'Bearer ' + getToken() } : {}) },
    body: body ? JSON.stringify(body) : undefined
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && url !== '/login') { localStorage.removeItem(KEY); }
  if (!res.ok) throw Object.assign(new Error(data.error || `HTTP ${res.status}`), { status: res.status });
  return data;
}

const storageNote = mode => mode === 'missing' ? `
  <div class="card admin-warn">⚠️ ${L(
    'Saving is not set up yet: connect a free Vercel Blob store to this project (see the README, step "Doctor panel"). Until then changes cannot be saved.',
    'الحفظ لسه مش متوصل: لازم توصلي مخزن Vercel Blob المجاني بالمشروع (الخطوات في README تحت "لوحة الدكتور"). لحد ما يتعمل، التعديلات مش هتتحفظ.')}</div>` : mode === 'local' ? `
  <div class="card admin-info">💻 ${L('Running on this computer: changes are saved in the .local-data folder.', 'شغال على الكمبيوتر: التعديلات بتتحفظ في فولدر .local-data.')}</div>` : '';

export async function renderAdmin(app, sub, query) {
  document.title = L('Doctor panel', 'لوحة الدكتور') + ' · MEC451';
  if (!getToken()) return renderLogin(app);
  try { await call('GET', '/check'); } catch { return renderLogin(app); }
  if (sub === 'new') return renderEditor(app, null);
  if (sub) return renderEditor(app, sub);
  return renderList(app);
}

// ---- login -----------------------------------------------------------
async function renderLogin(app) {
  const st = await call('GET', '/status').catch(() => ({}));
  app.innerHTML = `
  <div class="admin-login fade-in">
    <div class="card">
      <div class="admin-lock">🔒</div>
      <h1>${L('Doctor login', 'دخول دكتور المادة')}</h1>
      <p class="muted">${L('This page is only for the course doctor, to edit and add lectures.', 'الصفحة دي لدكتور المادة بس، لتعديل المحاضرات وإضافة محاضرات جديدة.')}</p>
      ${st.passwordSet === false ? `<div class="admin-warn">${L('The password is not set yet. Add ADMIN_PASSWORD in Vercel → Settings → Environment Variables.', 'الباسورد لسه متعملش. ضيفي ADMIN_PASSWORD في Vercel ← Settings ← Environment Variables.')}</div>` : ''}
      ${st.localDefault ? `<div class="admin-info">${L('On this computer the password is', 'على الكمبيوتر ده الباسورد هو')} <code>admin123</code></div>` : ''}
      <form id="login-form">
        <label>${L('Password', 'كلمة السر')}<input type="password" id="pw" autocomplete="current-password" required /></label>
        <button class="btn" type="submit">${L('Log in', 'دخول')}</button>
        <div class="admin-err" id="login-err"></div>
      </form>
    </div>
  </div>`;
  const pw = app.querySelector('#pw');
  pw.focus();
  app.querySelector('#login-form').addEventListener('submit', async e => {
    e.preventDefault();
    const err = app.querySelector('#login-err');
    err.textContent = '';
    try {
      const r = await call('POST', '/login', { password: pw.value });
      localStorage.setItem(KEY, JSON.stringify({ token: r.token, expires: r.expires }));
      renderList(app);
    } catch (x) {
      err.textContent = x.status === 401 ? L('Wrong password', 'كلمة السر غلط') : x.message;
    }
  });
}

// ---- lecture list ------------------------------------------------------
async function renderList(app) {
  const { storage, modules } = await call('GET', '/modules');
  const title = m => esc(isAr() ? (m.titleAr || m.title) : m.title);
  app.innerHTML = `
  <div class="fade-in">
    <div class="section-title admin-top">
      <h1>${L('Doctor panel', 'لوحة الدكتور')}</h1>
      <div class="admin-actions">
        <a class="btn" href="#/admin/new">＋ ${L('Add a lecture', 'إضافة محاضرة')}</a>
        <button class="btn ghost" id="logout">${L('Log out', 'خروج')}</button>
      </div>
    </div>
    ${storageNote(storage)}
    <p class="muted">${L('Edit any lecture, upload its new file to fill the content automatically, or hide a lecture from students.', 'تقدري تعدلي أي محاضرة، أو ترفعي ملفها الجديد فالمحتوى يتملي تلقائي، أو تخفي محاضرة عن الطلبة.')}</p>
    <div class="admin-list">
      ${modules.map(m => `
        <div class="card admin-row ${m.hidden ? 'is-hidden' : ''}" style="--accent:${m.color}">
          <div class="admin-row-main">
            <span class="admin-num">${m.number ? String(m.number).padStart(2, '0') : '—'}</span>
            <span class="admin-icon">${esc(m.icon)}</span>
            <div>
              <b>${title(m)}</b>
              <div class="admin-tags">
                ${m.kind === 'added' ? `<span class="tag new">${L('Added', 'مضافة')}</span>` : ''}
                ${m.edited ? `<span class="tag">${L('Edited', 'معدّلة')}</span>` : ''}
                ${m.hidden ? `<span class="tag off">${L('Hidden', 'مخفية')}</span>` : ''}
              </div>
            </div>
          </div>
          <div class="admin-row-btns">
            <a class="btn small" href="#/admin/${m.id}">${L('Edit', 'تعديل')}</a>
            ${m.hidden ? '' : `<a class="btn small ghost" href="#/module/${m.id}" target="_blank" rel="noopener">${L('View', 'عرض')}</a>`}
            <button class="btn small ghost" data-hide="${m.id}" data-v="${m.hidden ? 0 : 1}">${m.hidden ? L('Show', 'إظهار') : L('Hide', 'إخفاء')}</button>
            ${m.kind === 'added' ? `<button class="btn small danger" data-del="${m.id}">${L('Delete', 'حذف')}</button>` : ''}
            ${m.edited ? `<button class="btn small ghost" data-del="${m.id}" data-reset="1">${L('Restore original', 'رجوع للأصل')}</button>` : ''}
          </div>
        </div>`).join('')}
    </div>
  </div>`;
  app.querySelector('#logout').addEventListener('click', logout);
  app.querySelectorAll('[data-hide]').forEach(b => b.addEventListener('click', async () => {
    try { await call('POST', `/modules/${b.dataset.hide}/hidden`, { hidden: b.dataset.v === '1' }); clearApiCache(); renderList(app); }
    catch (e) { toast(e.message); }
  }));
  app.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => {
    if (b.dataset.armed !== '1') {
      b.dataset.armed = '1';
      b.textContent = L('Click again to confirm', 'اضغطي تاني للتأكيد');
      return;
    }
    try { await call('DELETE', `/modules/${b.dataset.del}`); clearApiCache(); toast(L('Done', 'تم')); renderList(app); }
    catch (e) { toast(e.message); }
  }));
}

// ---- editor --------------------------------------------------------------
const blankSection = () => ({ title: '', titleAr: '', points: [], pointsAr: [], formulas: [] });
const toLines = a => (a || []).join('\n');
const fromLines = s => s.split('\n').map(x => x.trim()).filter(Boolean);
const fToText = f => (f || []).map(x => (x.label ? `${x.label} | ${x.tex}` : x.tex)).join('\n');
const fFromText = s => fromLines(s).map(l => {
  const i = l.indexOf(' | ');
  return i >= 0 ? { label: l.slice(0, i).trim(), tex: l.slice(i + 3).trim() } : { label: '', tex: l };
});

async function renderEditor(app, id) {
  const status = await call('GET', '/status');
  let lec = id ? await call('GET', `/modules/${id}`) : { title: '', titleAr: '', icon: '📘', color: '#86A6A0', summary: '', summaryAr: '', sections: [blankSection()], files: [], kind: 'added' };
  const state = { ...lec, sections: lec.sections.map(s => ({ ...blankSection(), ...s })), files: [...(lec.files || [])] };

  app.innerHTML = `
  <div class="admin-editor fade-in">
    <div class="crumbs"><a href="#/admin">${L('Doctor panel', 'لوحة الدكتور')}</a> / ${id ? L('Edit lecture', 'تعديل محاضرة') : L('New lecture', 'محاضرة جديدة')}</div>
    <h1>${id ? L('Edit lecture', 'تعديل محاضرة') : L('Add a new lecture', 'إضافة محاضرة جديدة')}</h1>
    ${storageNote(status.storage)}

    <div class="card admin-upload">
      <h3>📄 ${L('Lecture file', 'ملف المحاضرة')}</h3>
      <p class="muted">${L('Upload the lecture as PDF or PowerPoint (.pptx). Students can download it from the lecture page, and you can fill the topics from it automatically.', 'ارفعي المحاضرة PDF أو PowerPoint (.pptx). الطلبة هيقدروا ينزلوها من صفحة المحاضرة، وتقدري تملي الموضوعات منها تلقائي.')}</p>
      <label class="btn file-btn">⬆ ${L('Choose file', 'اختاري الملف')}<input type="file" id="file" accept=".pdf,.pptx,application/pdf,application/vnd.openxmlformats-officedocument.presentationml.presentation" hidden /></label>
      <label class="check"><input type="checkbox" id="auto-fill" checked /> ${L('Fill the topics from the file (replaces the current topics)', 'املي الموضوعات من الملف (بيستبدل الموضوعات الحالية)')}</label>
      <div id="upload-status" class="muted"></div>
      <div id="files"></div>
    </div>

    <div class="card">
      <h3>${L('Basic information', 'البيانات الأساسية')}</h3>
      <div class="admin-grid">
        <label>${L('Title (English)', 'العنوان (إنجليزي)')}<input id="f-title" dir="ltr" value="${esc(state.title)}" /></label>
        <label>${L('Title (Arabic)', 'العنوان (عربي)')}<input id="f-titleAr" dir="rtl" value="${esc(state.titleAr)}" /></label>
        <label>${L('Icon (emoji)', 'الأيقونة (إيموجي)')}<input id="f-icon" value="${esc(state.icon)}" maxlength="8" /></label>
        <label>${L('Colour', 'اللون')}<input id="f-color" type="color" value="${esc(state.color)}" /></label>
        <label class="wide">${L('Short description (English)', 'وصف قصير (إنجليزي)')}<textarea id="f-summary" dir="ltr" rows="3">${esc(state.summary)}</textarea></label>
        <label class="wide">${L('Short description (Arabic)', 'وصف قصير (عربي)')}<textarea id="f-summaryAr" dir="rtl" rows="3">${esc(state.summaryAr)}</textarea></label>
      </div>
    </div>

    <div class="section-title" style="margin-top:22px"><h2>${L('Topics', 'الموضوعات')}</h2><span class="muted">${L('One point per line. Formulas: one per line, written as  name | LaTeX', 'كل نقطة في سطر. القوانين: كل قانون في سطر بالشكل  الاسم | LaTeX')}</span></div>
    <div id="sections"></div>
    <button class="btn ghost" id="add-sec">＋ ${L('Add a topic', 'إضافة موضوع')}</button>

    <div class="admin-save">
      <button class="btn" id="save">💾 ${L('Save and publish', 'حفظ ونشر')}</button>
      <a class="btn ghost" href="#/admin">${L('Cancel', 'إلغاء')}</a>
      <span id="save-status" class="muted"></span>
    </div>
  </div>`;

  const secBox = app.querySelector('#sections');
  const readForm = () => {
    for (const k of ['title', 'titleAr', 'icon', 'color', 'summary', 'summaryAr']) state[k] = app.querySelector('#f-' + k).value;
    secBox.querySelectorAll('.admin-sec').forEach((el, i) => {
      const s = state.sections[i];
      s.title = el.querySelector('[data-k=title]').value;
      s.titleAr = el.querySelector('[data-k=titleAr]').value;
      s.points = fromLines(el.querySelector('[data-k=points]').value);
      s.pointsAr = fromLines(el.querySelector('[data-k=pointsAr]').value);
      s.formulas = fFromText(el.querySelector('[data-k=formulas]').value);
    });
  };
  const drawFiles = () => {
    app.querySelector('#files').innerHTML = state.files.map((f, i) => `
      <div class="admin-file">📎 <a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.name)}</a>
        <button class="btn small ghost" data-rmfile="${i}">${L('Remove', 'إزالة')}</button></div>`).join('');
    app.querySelectorAll('[data-rmfile]').forEach(b => b.addEventListener('click', () => { state.files.splice(+b.dataset.rmfile, 1); drawFiles(); }));
  };
  const preview = (el, s) => {
    const box = el.querySelector('.f-preview');
    const list = fFromText(el.querySelector('[data-k=formulas]').value);
    box.innerHTML = list.map(f => `<div class="formula"><div class="f-label">${esc(f.label)}</div><div class="f-tex" dir="ltr">${tex(f.tex, true)}</div></div>`).join('');
  };
  const drawSections = () => {
    secBox.innerHTML = state.sections.map((s, i) => `
      <div class="card admin-sec">
        <div class="admin-sec-head">
          <b>${L('Topic', 'موضوع')} ${i + 1}</b>
          <span>
            <button class="btn small ghost" data-up="${i}" ${i ? '' : 'disabled'} title="${L('Move up', 'لفوق')}">↑</button>
            <button class="btn small ghost" data-down="${i}" ${i < state.sections.length - 1 ? '' : 'disabled'} title="${L('Move down', 'لتحت')}">↓</button>
            <button class="btn small danger" data-rm="${i}">${L('Delete', 'حذف')}</button>
          </span>
        </div>
        <div class="admin-grid">
          <label>${L('Title (English)', 'العنوان (إنجليزي)')}<input data-k="title" dir="ltr" value="${esc(s.title)}" /></label>
          <label>${L('Title (Arabic)', 'العنوان (عربي)')}<input data-k="titleAr" dir="rtl" value="${esc(s.titleAr)}" /></label>
          <label>${L('Points (English)', 'النقاط (إنجليزي)')}<textarea data-k="points" dir="ltr" rows="6">${esc(toLines(s.points))}</textarea></label>
          <label>${L('Points (Arabic)', 'النقاط (عربي)')}<textarea data-k="pointsAr" dir="rtl" rows="6">${esc(toLines(s.pointsAr))}</textarea></label>
          <label class="wide">${L('Formulas', 'القوانين')}<textarea data-k="formulas" dir="ltr" rows="3" placeholder="Fourier's law | q = -kA\\frac{dT}{dx}">${esc(fToText(s.formulas))}</textarea></label>
        </div>
        <div class="formulas f-preview"></div>
      </div>`).join('') || `<p class="muted">${L('No topics yet.', 'مفيش موضوعات لسه.')}</p>`;
    secBox.querySelectorAll('.admin-sec').forEach((el, i) => {
      preview(el, state.sections[i]);
      el.querySelector('[data-k=formulas]').addEventListener('input', () => preview(el));
    });
    const move = (i, d) => { readForm(); const [x] = state.sections.splice(i, 1); state.sections.splice(i + d, 0, x); drawSections(); };
    secBox.querySelectorAll('[data-up]').forEach(b => b.addEventListener('click', () => move(+b.dataset.up, -1)));
    secBox.querySelectorAll('[data-down]').forEach(b => b.addEventListener('click', () => move(+b.dataset.down, 1)));
    secBox.querySelectorAll('[data-rm]').forEach(b => b.addEventListener('click', () => { readForm(); state.sections.splice(+b.dataset.rm, 1); drawSections(); }));
  };
  drawSections();
  drawFiles();
  app.querySelector('#add-sec').addEventListener('click', () => { readForm(); state.sections.push(blankSection()); drawSections(); });

  // upload + automatic fill
  app.querySelector('#file').addEventListener('change', async e => {
    const file = e.target.files[0];
    if (!file) return;
    const st = app.querySelector('#upload-status');
    readForm();
    if (app.querySelector('#auto-fill').checked && /\.(pdf|pptx)$/i.test(file.name)) {
      st.textContent = L('Reading the file…', 'بقرا الملف…');
      try {
        const { extractSections } = await import('../admin/extract.js');
        const secs = await extractSections(file);
        const cover = secs[0]?.cover ? secs.shift() : null;
        if (secs.length) {
          state.sections = secs;
          if (!state.title && !state.titleAr && cover) state.title = cover.title;
          app.querySelector('#f-title').value = state.title;
          drawSections();
          toast(L(`${secs.length} topics filled from the file. Review them, then save.`, `اتملى ${secs.length} موضوع من الملف. راجعيهم وبعدين احفظي.`));
        } else toast(L('No text was found in the file (it may be scanned images).', 'مفيش نص في الملف (ممكن يكون صور متصورة).'));
      } catch (x) { console.error(x); toast(L('Could not read the file: ', 'مقدرتش أقرا الملف: ') + x.message); }
    }
    st.textContent = L('Uploading…', 'بيترفع…');
    try {
      const f = await uploadFile(file, status.upload, p => { st.textContent = L('Uploading… ', 'بيترفع… ') + Math.round(p) + '%'; });
      state.files.push(f);
      drawFiles();
      st.textContent = L('Uploaded. Press "Save and publish" to keep it.', 'اترفع. اضغطي "حفظ ونشر" عشان يتحفظ.');
    } catch (x) {
      st.textContent = L('Upload failed: ', 'الرفع فشل: ') + x.message;
    }
    e.target.value = '';
  });

  app.querySelector('#save').addEventListener('click', async () => {
    readForm();
    const out = app.querySelector('#save-status');
    if (!state.title.trim() && !state.titleAr.trim()) { out.textContent = L('Write a title first.', 'اكتبي عنوان الأول.'); return; }
    const body = { ...state, sections: state.sections.filter(s => s.title || s.titleAr || s.points.length || s.pointsAr.length) };
    out.textContent = L('Saving…', 'بيتحفظ…');
    try {
      const r = id ? await call('PUT', `/modules/${id}`, body) : await call('POST', '/modules', body);
      clearApiCache();
      toast(L('Saved. Students see it now.', 'اتحفظ. الطلبة هيشوفوه دلوقتي.'));
      location.hash = `#/admin`;
      void r;
    } catch (x) { out.textContent = x.message; }
  });
}

async function uploadFile(file, mode, onProgress) {
  if (mode === 'client') {
    const { upload } = await import('/vendor/blob-client.js');
    const r = await upload('lectures/' + file.name.replace(/[^\w.\- ]+/g, '_'), file, {
      access: 'public',
      handleUploadUrl: '/api/admin/upload',
      headers: { authorization: 'Bearer ' + getToken() },
      multipart: file.size > 8 * 1024 * 1024,
      onUploadProgress: e => onProgress?.(e.percentage)
    });
    return { name: file.name, url: r.url };
  }
  if (mode === 'local' || mode === 'server') {
    if (mode === 'server' && file.size > 4.3 * 1024 * 1024) throw new Error(L('The file is larger than 4 MB. Add the BLOB_READ_WRITE_TOKEN (see README) to upload big files.', 'الملف أكبر من 4 ميجا. ضيفي BLOB_READ_WRITE_TOKEN (الخطوات في README) عشان ترفعي ملفات كبيرة.'));
    const res = await fetch('/api/admin/upload-local?name=' + encodeURIComponent(file.name), {
      method: 'POST', headers: { authorization: 'Bearer ' + getToken(), 'content-type': file.type || 'application/octet-stream' }, body: file
    });
    const d = await res.json();
    if (!res.ok) throw new Error(d.error || 'HTTP ' + res.status);
    return { name: file.name, url: d.url };
  }
  throw new Error(L('Storage is not connected yet', 'التخزين لسه مش متوصل'));
}
