// Scene kit: mounts a Three.js scene into a container with orbit
// controls, CSS2D labels, a small control panel, resize handling and
// pause-when-offscreen. Scene builders live in ./scenes.js.
import { t, trScene } from '../i18n.js';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { builders } from './scenes.js';

const active = new Set();

export function webglAvailable() {
  try {
    const c = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
  } catch { return false; }
}

// other 3D widgets (e.g. the home carousel) register here so the router can stop them
export function trackScene(handle) { active.add(handle); return () => active.delete(handle); }

export function disposeAllScenes() {
  for (const s of [...active]) s.dispose();
}

export function mountScene(container, name, opts = {}) {
  const build = builders[name];
  if (!build) throw new Error(`Unknown scene: ${name}`);
  if (!webglAvailable()) {
    container.innerHTML = `<div class="no-webgl">${t('scene.noWebgl')}</div>`;
    return { dispose() {} };
  }

  const accent = new THREE.Color(opts.accent || '#ff6b35');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  const labelRenderer = new CSS2DRenderer();
  Object.assign(labelRenderer.domElement.style, { position: 'absolute', top: '0', left: '0', pointerEvents: 'none' });
  container.appendChild(labelRenderer.domElement);

  const scene = new THREE.Scene();
  // soft studio reflections so metals (mirrors, pipes, tanks) read well
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  scene.environmentIntensity = 0.55;
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500);
  camera.position.set(8, 6, 10);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxDistance = 60;
  controls.minDistance = 2;
  controls.autoRotate = !!opts.autoRotate;
  controls.autoRotateSpeed = 0.6;

  scene.add(new THREE.HemisphereLight(0xbfd9ff, 0x1a1020, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(6, 12, 8);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun);

  // ---- overlay UI -------------------------------------------------
  let panel = null;
  const ensurePanel = () => {
    if (panel) return panel;
    panel = document.createElement('div');
    panel.className = 'scene-panel';
    const tg = document.createElement('button');
    tg.className = 'panel-toggle'; tg.type = 'button'; tg.textContent = t('scene.hide');
    tg.onclick = () => { panel.classList.toggle('collapsed'); tg.textContent = t(panel.classList.contains('collapsed') ? 'scene.controls' : 'scene.hide'); };
    panel.appendChild(tg);
    container.appendChild(panel);
    // phones: start with the controls folded so the model is visible
    if (container.clientWidth < 700) { panel.classList.add('collapsed'); tg.textContent = t('scene.controls'); }
    return panel;
  };
  if (opts.title) {
    const ttl = document.createElement('div'); ttl.className = 'scene-title'; ttl.textContent = opts.title; container.appendChild(ttl);
  }
  const hint = document.createElement('div');
  hint.className = 'scene-hint'; hint.textContent = t('scene.hint');
  container.appendChild(hint);

  const ui = {
    slider({ label, min, max, step = 1, value, unit = '', onChange }) {
      const p = ensurePanel();
      const l = document.createElement('label');
      const head = document.createElement('span');
      const val = document.createElement('b');
      head.append(document.createTextNode(trScene(label)), val);
      const input = Object.assign(document.createElement('input'), { type: 'range', min, max, step, value });
      const show = () => { val.textContent = `${Number(input.value)} ${unit}`.trim(); };
      input.addEventListener('input', () => { show(); onChange?.(Number(input.value)); });
      show();
      l.append(head, input); p.appendChild(l);
      onChange?.(Number(value));
      return input;
    },
    select({ label, options, value, onChange }) {
      const p = ensurePanel();
      const l = document.createElement('label');
      const head = document.createElement('span'); head.textContent = trScene(label);
      const s = document.createElement('select');
      options.forEach(o => { const op = document.createElement('option'); op.value = o.value; op.textContent = trScene(o.label); s.appendChild(op); });
      s.value = value;
      s.addEventListener('change', () => onChange?.(s.value));
      l.append(head, s); p.appendChild(l);
      onChange?.(value);
      return s;
    },
    toggle({ label, value = false, onChange }) {
      const p = ensurePanel();
      const l = document.createElement('label');
      l.style.flexDirection = 'row'; l.style.alignItems = 'center'; l.style.gap = '8px'; l.style.color = 'var(--text)';
      const c = Object.assign(document.createElement('input'), { type: 'checkbox', checked: value });
      c.addEventListener('change', () => onChange?.(c.checked));
      l.append(c, document.createTextNode(trScene(label))); p.appendChild(l);
      onChange?.(value);
      return c;
    },
    readout() {
      const p = ensurePanel();
      const d = document.createElement('div'); d.className = 'readout'; p.appendChild(d);
      return d;
    }
  };

  const label = (text, position, cls = '') => {
    const el = document.createElement('div');
    el.className = `label3d ${cls}`; el.textContent = trScene(text);
    const obj = new CSS2DObject(el);
    if (position) obj.position.copy(position);
    return obj;
  };

  const ctx = { THREE, scene, camera, controls, renderer, ui, label, accent, opts, container };
  let built;
  try {
    built = build(ctx) || {};
  } catch (e) {
    console.error(e);
    container.innerHTML = `<div class="no-webgl">Could not build this 3D scene: ${e.message}</div>`;
    renderer.dispose();
    return { dispose() {} };
  }

  // ---- sizing, visibility, loop ----------------------------------
  // scenes are framed for a wide desktop stage; on a narrow (phone) stage the
  // camera moves back along the same direction so the whole model stays in view
  const baseOffset = camera.position.clone().sub(controls.target);
  let lastFactor = 1;
  const resize = () => {
    const w = container.clientWidth || 1, h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = w + 'px';
    renderer.domElement.style.height = h + 'px';
    labelRenderer.setSize(w, h);
    camera.aspect = w / h;
    const factor = Math.min(2.4, Math.max(1, 1.5 / camera.aspect));
    if (Math.abs(factor - lastFactor) > 0.01) {
      camera.position.copy(controls.target).add(baseOffset.clone().multiplyScalar(factor));
      lastFactor = factor;
    }
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(container);

  const clock = new THREE.Clock();
  let time = 0, raf = 0, disposed = false;
  const loop = () => {
    if (disposed) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!visible || document.hidden) return;
    time += dt;
    built.update?.(dt, time);
    controls.update();
    renderer.render(scene, camera);
    labelRenderer.render(scene, camera);
  };
  loop();

  const handle = {
    ctx,
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      controls.dispose();
      built.dispose?.();
      scene.traverse(o => {
        o.geometry?.dispose?.();
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach(m => { m.map?.dispose?.(); m.dispose?.(); });
      });
      envTex.dispose(); pmrem.dispose();
      renderer.dispose();
      container.innerHTML = '';
      active.delete(handle);
    }
  };
  active.add(handle);
  return handle;
}
