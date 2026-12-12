// Reads a lecture file in the browser and turns it into sections:
// one section per slide/page (pages with the same title are joined).
// PDF uses pdf.js; PowerPoint (.pptx) is read directly (it is a zip of XML files).

const AR = /[؀-ۿ]/;
const isArabic = text => {
  const letters = text.replace(/[^A-Za-z؀-ۿ]/g, '');
  return letters.length > 0 && (letters.match(/[؀-ۿ]/g) || []).length / letters.length > 0.5;
};
const tidy = s => s.replace(/\s+/g, ' ').replace(/^[•▪●○◦\-–·*]\s*/, '').trim();
const junk = s => !s || /^\d{1,3}$/.test(s) || s.length < 2;

// ---- PDF ---------------------------------------------------------------
async function pdfPages(file) {
  const pdfjs = await import('/vendor/pdfjs/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = '/vendor/pdfjs/pdf.worker.min.mjs';
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) }).promise;
  const pages = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const tc = await (await doc.getPage(p)).getTextContent();
    // group text pieces into lines by their vertical position
    const rows = [];
    for (const it of tc.items) {
      if (!it.str?.trim()) { if (it.hasEOL && rows.length) rows[rows.length - 1].eol = true; continue; }
      const y = Math.round(it.transform[5]);
      const h = Math.abs(it.transform[3]) || it.height || 0;
      const row = rows.find(r => !r.eol && Math.abs(r.y - y) <= Math.max(2, h * 0.4));
      if (row) { row.parts.push([it.transform[4], it.str]); row.h = Math.max(row.h, h); }
      else rows.push({ y, h, parts: [[it.transform[4], it.str]] });
      if (it.hasEOL) rows[rows.length - 1].eol = true;
    }
    rows.sort((a, b) => b.y - a.y);
    const lines = rows.map(r => ({ text: tidy(r.parts.sort((a, b) => a[0] - b[0]).map(x => x[1]).join(' ')), h: r.h }))
      .filter(l => !junk(l.text));
    if (!lines.length) continue;
    // the title is the line with the biggest font among the first lines of the page
    const head = lines.slice(0, 4);
    const big = head.reduce((a, b) => (b.h > a.h + 0.5 ? b : a), head[0]);
    pages.push({ title: big.text, lines: lines.filter(l => l !== big).map(l => l.text) });
  }
  return pages;
}

// ---- PowerPoint (.pptx) --------------------------------------------------
async function unzip(buf) {
  const v = new DataView(buf);
  let e = buf.byteLength - 22;
  while (e > 0 && v.getUint32(e, true) !== 0x06054b50) e--;
  const count = v.getUint16(e + 10, true);
  let p = v.getUint32(e + 16, true);
  const files = new Map();
  for (let i = 0; i < count; i++) {
    const method = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true);
    const nameLen = v.getUint16(p + 28, true), extra = v.getUint16(p + 30, true), comment = v.getUint16(p + 32, true);
    const local = v.getUint32(p + 42, true);
    const name = new TextDecoder().decode(new Uint8Array(buf, p + 46, nameLen));
    files.set(name, { method, size, local });
    p += 46 + nameLen + extra + comment;
  }
  return async name => {
    const f = files.get(name);
    if (!f) return null;
    const start = f.local + 30 + v.getUint16(f.local + 26, true) + v.getUint16(f.local + 28, true);
    const data = new Uint8Array(buf, start, f.size);
    if (f.method === 0) return new TextDecoder().decode(data);
    const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Response(stream).text();
  };
}

async function pptxPages(file) {
  const read = await unzip(await file.arrayBuffer());
  const xmlOf = async n => { const t = await read(n); return t && new DOMParser().parseFromString(t, 'application/xml'); };
  const pres = await xmlOf('ppt/presentation.xml');
  const rels = await xmlOf('ppt/_rels/presentation.xml.rels');
  if (!pres || !rels) throw new Error('This PowerPoint file could not be read');
  const target = {};
  for (const r of rels.getElementsByTagName('Relationship')) target[r.getAttribute('Id')] = r.getAttribute('Target');
  const ids = [...pres.getElementsByTagNameNS('*', 'sldId')].map(s => s.getAttribute('r:id') || s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id'));
  const pages = [];
  for (const id of ids) {
    const xml = await xmlOf('ppt/' + String(target[id]).replace(/^\/?ppt\//, ''));
    if (!xml) continue;
    let title = '';
    const lines = [];
    for (const sp of xml.getElementsByTagNameNS('*', 'sp')) {
      const ph = sp.getElementsByTagNameNS('*', 'ph')[0];
      const isTitle = ph && /title/i.test(ph.getAttribute('type') || '');
      const paras = [...sp.getElementsByTagNameNS('*', 'p')]
        .map(p => tidy([...p.getElementsByTagNameNS('*', 't')].map(t => t.textContent).join('')))
        .filter(t => !junk(t));
      if (isTitle && !title) title = paras.join(' ');
      else lines.push(...paras);
    }
    if (!title && lines.length) title = lines.shift();
    if (title || lines.length) pages.push({ title: title || '—', lines });
  }
  return pages;
}

// ---- pages → sections -----------------------------------------------------
export async function extractSections(file) {
  const name = file.name.toLowerCase();
  let pages;
  if (name.endsWith('.pdf')) pages = await pdfPages(file);
  else if (name.endsWith('.pptx')) pages = await pptxPages(file);
  else throw new Error('Only PDF or PowerPoint (.pptx) files can be read');
  const sections = [];
  for (const pg of pages) {
    const last = sections[sections.length - 1];
    const ar = isArabic(pg.title + ' ' + pg.lines.join(' '));
    if (last && last._key === pg.title.toLowerCase()) {
      (ar ? last.pointsAr : last.points).push(...pg.lines);
      continue;
    }
    sections.push({
      _key: pg.title.toLowerCase(),
      title: ar ? '' : pg.title, titleAr: ar ? pg.title : '',
      points: ar ? [] : [...pg.lines], pointsAr: ar ? [...pg.lines] : [], formulas: []
    });
  }
  const out = sections.filter(s => s.points.length || s.pointsAr.length || s.title || s.titleAr)
    .map(({ _key, ...s }) => ({ ...s, title: s.title || s.titleAr, points: s.points.slice(0, 200), pointsAr: s.pointsAr.slice(0, 200) }));
  // a first page that is only a cover (course name, doctor) is dropped
  if (out.length > 3 && out[0].points.length + out[0].pointsAr.length <= 3) out[0].cover = true;
  return out;
}

export { AR };
