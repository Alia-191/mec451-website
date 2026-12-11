// Copies the browser libraries (Three.js, KaTeX) from node_modules into public/vendor,
// so the site is pure static files + one API (works on Vercel and offline).
// Run after updating three or katex:  npm run vendor
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(path.dirname(new URL(import.meta.url).pathname), '..');
const nm = p => path.join(root, 'node_modules', p);
const out = p => path.join(root, 'public', 'vendor', p);
const copy = (from, to) => { fs.mkdirSync(path.dirname(out(to)), { recursive: true }); fs.cpSync(nm(from), out(to), { recursive: true }); };

fs.rmSync(out(''), { recursive: true, force: true });
copy('three/build/three.module.js', 'three/build/three.module.js');
copy('three/build/three.core.js', 'three/build/three.core.js');
for (const f of ['controls/OrbitControls.js', 'renderers/CSS2DRenderer.js', 'environments/RoomEnvironment.js']) copy(`three/examples/jsm/${f}`, `three/examples/jsm/${f}`);
copy('katex/dist/katex.mjs', 'katex/katex.mjs');
copy('katex/dist/katex.min.css', 'katex/katex.min.css');
copy('katex/dist/fonts', 'katex/fonts');
for (const p of ['three/LICENSE', 'katex/LICENSE']) if (fs.existsSync(nm(p))) copy(p, p.replace('/LICENSE', '/LICENSE.txt'));
console.log('Copied Three.js and KaTeX into public/vendor');
