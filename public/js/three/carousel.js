// Home page carousel: one floating 3D engineering model per lecture.
// The current lecture sits large in the middle, the neighbours peek in from the
// sides, and the page behind changes colour with every slide.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { webglAvailable, trackScene } from './kit.js';

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.15, ...o });
const glow = color => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 1.2, roughness: 0.4 });

// small helpers for the engineering models
const box = (w, h, d, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); return o; };
const cyl = (r1, r2, h, m, seg = 32) => new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m);
const tube = (pts, r, m) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p))), 64, r, 12, false), m);
function heatArrow(color, len = 0.9) {
  const g = new THREE.Group();
  const m = glow(color);
  const shaft = cyl(0.045, 0.045, len * 0.7, m, 12); shaft.rotation.z = -Math.PI / 2; shaft.position.x = len * 0.35; g.add(shaft);
  const head = cyl(0, 0.12, len * 0.3, m, 16); head.rotation.z = -Math.PI / 2; head.position.x = len * 0.85; g.add(head);
  return g;
}
// particles that travel along x between a and b (looping)
function streamer(count, color, a, b, spread = 0.35, size = 0.05) {
  const g = new THREE.Group(); const ps = [];
  const m = glow(color);
  for (let i = 0; i < count; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(size, 8, 6), m);
    p.userData = { o: Math.random(), y: (Math.random() - 0.5) * spread, z: (Math.random() - 0.5) * spread };
    g.add(p); ps.push(p);
  }
  g.userData.tick = (t, speed = 0.35) => ps.forEach(p => {
    const u = (t * speed + p.userData.o) % 1;
    p.position.set(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u + p.userData.y, a[2] + (b[2] - a[2]) * u + p.userData.z);
  });
  return g;
}
const steel = () => mat('#B9C3CC', { metalness: 0.75, roughness: 0.28 });

// ---- one engineering model per lecture --------------------------------------
const models = {
  // 1: plane wall cross-section, hot side to cold side, heat flowing through
  'heat-transfer'() {
    const g = new THREE.Group();
    ['#9E2B25', '#D0623F', '#E9A15B', '#F0D7A0'].forEach((c, i) => g.add(box(0.32, 1.9, 1.4, mat(c), -0.48 + i * 0.32, 0.95, 0)));
    const hot = streamer(14, '#FF8A4C', [-1.6, 0.95, 0], [-0.7, 0.95, 0], 1.2, 0.05);
    const cold = streamer(10, '#8FC3E8', [0.7, 0.95, 0], [1.6, 0.95, 0], 1.2, 0.045);
    g.add(hot, cold);
    [0.5, 0.95, 1.4].forEach(y => { const a = heatArrow('#FF8A4C', 0.7); a.position.set(-1.75, y, 0.75); g.add(a); });
    g.userData.spin = t => { hot.userData.tick(t, 0.5); cold.userData.tick(t, 0.3); };
    return g;
  },
  // 2: building section: brick + insulation + gypsum, double-glazed window
  'building-science'() {
    const g = new THREE.Group();
    g.add(box(2.2, 0.08, 1.6, mat('#3A3F45'), 0, 0.04, 0));
    g.add(box(0.28, 1.8, 1.6, mat('#9C4A35', { roughness: 0.8 }), -0.95, 0.94, 0));       // brick
    g.add(box(0.2, 1.8, 1.6, mat('#E8C35A', { roughness: 0.9 }), -0.71, 0.94, 0));       // insulation
    g.add(box(0.06, 1.8, 1.6, mat('#ECE7DA'), -0.58, 0.94, 0));                           // gypsum
    const glass = new THREE.MeshPhysicalMaterial({ color: '#BFE0F0', transmission: 0.6, transparent: true, opacity: 0.45, roughness: 0.05 });
    const frame = mat('#2C2C2C');
    g.add(box(0.06, 0.9, 0.9, frame, -0.3, 1.1, 0));
    g.add(box(0.03, 0.8, 0.8, glass, -0.22, 1.1, 0), box(0.03, 0.8, 0.8, glass, -0.12, 1.1, 0));
    const roof = box(2.2, 0.1, 1.6, mat('#541717'), 0, 1.88, 0); g.add(roof);
    const out = streamer(8, '#FF8A4C', [-0.4, 1.1, 0], [-1.7, 1.1, 0], 0.8, 0.045); g.add(out);
    g.userData.spin = t => out.userData.tick(t, 0.25);
    return g;
  },
  // 3: parabolic trough collector with receiver tube and incoming rays
  'acoustics-solar'() {
    const g = new THREE.Group();
    const shape = []; for (let i = 0; i <= 24; i++) { const x = -1 + i / 12; shape.push(new THREE.Vector2(x, x * x * 0.55)); }
    const pts = shape.map(v => new THREE.Vector3(v.x, v.y, 0));
    // build the trough as a ribbon
    const geo = new THREE.BufferGeometry(); const verts = []; const idx = []; const L = 2.2;
    pts.forEach(p => { verts.push(p.x, p.y, -L / 2, p.x, p.y, L / 2); });
    for (let i = 0; i < pts.length - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const mirror = new THREE.Mesh(geo, mat('#DDE6EE', { metalness: 1, roughness: 0.08, side: THREE.DoubleSide }));
    const trough = new THREE.Group(); trough.add(mirror); trough.position.y = 0.55; g.add(trough);
    const focus = 1 / (4 * 0.55);
    const rec = cyl(0.07, 0.07, 2.4, glow('#E9A15B'), 20); rec.rotation.x = Math.PI / 2; rec.position.y = focus; trough.add(rec);
    [-0.9, 0.9].forEach(z => { const s = cyl(0.04, 0.04, 0.9, mat('#2C2C2C'), 10); s.position.set(0, 0.0, z); g.add(s); });
    const rays = [];
    [-0.7, -0.35, 0.35, 0.7].forEach(x => {
      const y0 = x * x * 0.55;
      const r = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, 2.1, 0), new THREE.Vector3(x, y0, 0), new THREE.Vector3(0, focus, 0)]), new THREE.LineBasicMaterial({ color: '#F2C879', transparent: true }));
      trough.add(r); rays.push(r);
    });
    g.userData.spin = t => rays.forEach((r, i) => { r.material.opacity = 0.45 + 0.55 * Math.abs(Math.sin(t * 2 + i)); });
    return g;
  },
  // 4: centrifugal pump: volute, motor, suction and discharge pipes
  'water-supply'() {
    const g = new THREE.Group();
    const blue = mat('#3E6E9E', { metalness: 0.4, roughness: 0.35 });
    g.add(box(1.9, 0.12, 0.9, mat('#2C2C2C'), 0.2, 0.06, 0));
    const volute = cyl(0.55, 0.55, 0.4, blue, 40); volute.rotation.x = Math.PI / 2; volute.position.set(-0.45, 0.72, 0); g.add(volute);
    const motor = cyl(0.36, 0.36, 1.0, mat('#2F3B4A', { metalness: 0.5, roughness: 0.4 }), 32); motor.rotation.z = Math.PI / 2; motor.position.set(0.55, 0.55, 0); g.add(motor);
    for (let i = 0; i < 6; i++) { const f = box(0.04, 0.78, 0.78, mat('#3A4756'), 0.25 + i * 0.12, 0.55, 0); g.add(f); }
    const suction = cyl(0.17, 0.17, 0.9, steel(), 24); suction.rotation.x = Math.PI / 2; suction.position.set(-0.45, 0.72, 0.6); g.add(suction);
    const discharge = cyl(0.13, 0.13, 0.9, steel(), 24); discharge.position.set(-0.85, 1.35, 0); g.add(discharge);
    const water = streamer(10, '#6FB2E8', [-0.85, 1.0, 0], [-0.85, 1.9, 0], 0.12, 0.045); g.add(water);
    const shaft = new THREE.Group(); shaft.position.set(-0.45, 0.72, 0.21); g.add(shaft);
    for (let i = 0; i < 6; i++) { const v = box(0.38, 0.05, 0.02, mat('#D6CCA8'), 0.19, 0, 0); const h = new THREE.Group(); h.rotation.z = i * Math.PI / 3; h.add(v); shaft.add(h); }
    g.userData.spin = (t, dt) => { shaft.rotation.z -= dt * 6; water.userData.tick(t, 0.6); };
    return g;
  },
  // 5: thermosyphon solar water heater: tilted flat plate + tank above
  'solar-water-heating'() {
    const g = new THREE.Group();
    const col = new THREE.Group(); col.rotation.z = 0.6; col.position.set(-0.25, 0.75, 0); g.add(col);
    col.add(box(1.7, 0.1, 1.2, mat('#1F2833', { metalness: 0.6, roughness: 0.25 })));
    for (let i = 0; i < 7; i++) col.add(box(1.6, 0.03, 0.04, mat('#B36A3A', { metalness: 0.7 }), 0, 0.07, -0.48 + i * 0.16));
    col.add(box(1.7, 0.02, 1.2, new THREE.MeshPhysicalMaterial({ color: '#CFE7F3', transparent: true, opacity: 0.25, roughness: 0.05 }), 0, 0.1, 0));
    const tank = cyl(0.3, 0.3, 1.3, mat('#D6CCA8'), 32); tank.rotation.x = Math.PI / 2; tank.position.set(0.75, 1.55, 0); g.add(tank);
    g.add(tube([[0.45, 1.5, 0.45], [0.2, 1.3, 0.45], [0.35, 1.25, 0.45]], 0.04, mat('#C2584A')));
    g.add(tube([[0.6, 1.3, -0.45], [0.2, 0.5, -0.45], [-0.85, 0.35, -0.45]], 0.04, mat('#5E8FC0')));
    [-0.3, 0.6].forEach(z => { const s = cyl(0.03, 0.03, 1.3, mat('#2C2C2C'), 8); s.position.set(0.75, 0.65, z); g.add(s); });
    const sun = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), glow('#F2B45A')); sun.position.set(-1.25, 2.0, 0.3); g.add(sun);
    const rays = streamer(8, '#F2C879', [-1.15, 1.9, 0.3], [-0.4, 1.0, 0.0], 0.3, 0.035); g.add(rays);
    g.userData.spin = t => rays.userData.tick(t, 0.45);
    return g;
  },
  // 6: engineering calculator with a formula card
  'solved-examples'() {
    const g = new THREE.Group();
    const body = box(1.1, 0.16, 1.6, mat('#1F2833', { roughness: 0.4 }), 0.25, 0.3, 0); body.rotation.x = -0.25; g.add(body);
    const screen = box(0.85, 0.02, 0.35, glow('#8AA37A'), 0, 0.09, -0.5); screen.material.emissiveIntensity = 0.5; body.add(screen);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) body.add(box(0.16, 0.04, 0.14, mat(c === 3 ? '#C9A97E' : '#D6CCA8'), -0.3 + c * 0.2, 0.09, -0.12 + r * 0.2));
    const card = box(0.9, 1.15, 0.03, mat('#EFE6CC'), -0.75, 1.15, -0.2); card.rotation.y = 0.35; g.add(card);
    for (let i = 0; i < 5; i++) card.add(box(0.6 - (i % 2) * 0.2, 0.05, 0.01, mat('#3A3F45'), -0.05, 0.38 - i * 0.18, 0.02));
    g.userData.spin = t => { card.position.y = 1.15 + Math.sin(t * 1.5) * 0.06; };
    return g;
  },
  // 7: a 3D psychrometric chart: saturation curve, RH lines and a moving state point
  'psychrometry'() {
    const g = new THREE.Group();
    const board = box(2.4, 1.7, 0.06, mat('#1A222D'), 0, 1.0, 0); g.add(board);
    const X = t => -1.05 + (t / 45) * 2.1, Y = w => 0.25 + (w / 0.03) * 1.45;
    const ws = t => { const ps = 0.61078 * Math.exp(17.27 * t / (t + 237.3)); return 0.622 * ps / (101.325 - ps); };
    [1, 0.6, 0.3].forEach((rh, k) => {
      const pts = []; for (let t = 0; t <= 45; t += 1.5) { const w = 0.622 * rh * (0.61078 * Math.exp(17.27 * t / (t + 237.3))) / (101.325 - rh * 0.61078 * Math.exp(17.27 * t / (t + 237.3))); if (w > 0.03) break; pts.push([X(t), Y(w), 0.05]); }
      g.add(tube(pts, k ? 0.012 : 0.022, k ? mat('#8FA5BF') : glow('#8FC3E8')));
    });
    for (let i = 0; i < 6; i++) g.add(box(0.008, 1.45, 0.01, mat('#3A4756'), X(i * 9), 0.97, 0.04));
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 16, 12), glow('#E9A15B')); g.add(dot);
    g.userData.spin = t => { const tt = 22 + Math.sin(t * 0.8) * 8; dot.position.set(X(tt), Y(ws(tt) * 0.5), 0.09); };
    return g;
  },
  // 8: air handling unit: mixing box, cooling coil fins, fan, air flow
  'ac-processes'() {
    const g = new THREE.Group();
    const casing = new THREE.MeshPhysicalMaterial({ color: '#8FA5BF', transparent: true, opacity: 0.22, roughness: 0.2 });
    g.add(box(2.6, 1.0, 1.0, casing, 0, 0.75, 0));
    g.add(new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(2.6, 1.0, 1.0)), new THREE.LineBasicMaterial({ color: '#D6CCA8' })).translateY(0.75));
    for (let i = 0; i < 12; i++) g.add(box(0.015, 0.9, 0.9, steel(), -0.15 + i * 0.03, 0.75, 0));        // coil fins
    for (let i = 0; i < 4; i++) { const p = cyl(0.03, 0.03, 0.95, mat('#B36A3A', { metalness: 0.7 }), 10); p.rotation.x = Math.PI / 2; p.position.set(0.02, 0.4 + i * 0.23, 0); g.add(p); }
    const fan = new THREE.Group(); fan.position.set(0.95, 0.75, 0); g.add(fan);
    for (let i = 0; i < 8; i++) { const b = box(0.04, 0.34, 0.6, mat('#D6CCA8')); b.position.set(Math.cos(i * Math.PI / 4) * 0.25, Math.sin(i * Math.PI / 4) * 0.25, 0); b.rotation.z = i * Math.PI / 4 + 0.4; fan.add(b); }
    const warm = streamer(10, '#FF8A4C', [-1.5, 0.75, 0], [-0.2, 0.75, 0], 0.7, 0.04);
    const cool = streamer(10, '#8FC3E8', [0.2, 0.75, 0], [1.5, 0.75, 0], 0.7, 0.04);
    g.add(warm, cool);
    g.userData.spin = (t, dt) => { fan.rotation.x += dt * 4; warm.userData.tick(t, 0.45); cool.userData.tick(t, 0.45); };
    return g;
  },
  // 9: supply duct with a ceiling diffuser and fresh air entering
  'ventilation-loads'() {
    const g = new THREE.Group();
    const sheet = mat('#AEB8C2', { metalness: 0.6, roughness: 0.35 });
    g.add(box(2.4, 0.5, 0.6, sheet, -0.1, 1.55, 0));
    const drop = box(0.5, 0.5, 0.5, sheet, 0.6, 1.1, 0); g.add(drop);
    const diff = box(0.9, 0.06, 0.9, mat('#E4DCC3'), 0.6, 0.83, 0); g.add(diff);
    for (let i = 0; i < 4; i++) g.add(box(0.7 - i * 0.16, 0.02, 0.02, mat('#3A3F45'), 0.6, 0.795, -0.3 + i * 0.2));
    const intake = cyl(0.3, 0.3, 0.12, mat('#2C2C2C'), 32); intake.rotation.z = Math.PI / 2; intake.position.set(-1.33, 1.55, 0); g.add(intake);
    const fan = new THREE.Group(); fan.position.set(-1.4, 1.55, 0); g.add(fan);
    for (let i = 0; i < 4; i++) { const b = box(0.02, 0.24, 0.08, mat('#D6CCA8')); b.geometry.translate(0, 0.12, 0); b.rotation.x = i * Math.PI / 2; fan.add(b); }
    const air = streamer(10, '#9FD0EE', [0.6, 0.75, 0], [0.6, 0.05, 0], 0.7, 0.04); g.add(air);
    const fresh = streamer(8, '#C6E6C0', [-2.1, 1.55, 0], [-1.45, 1.55, 0], 0.3, 0.035); g.add(fresh);
    g.userData.spin = (t, dt) => { fan.rotation.x += dt * 8; air.userData.tick(t, 0.4); fresh.userData.tick(t, 0.5); };
    return g;
  },
  // 10: room cut-away: window with sun, people, lights and a split AC unit
  'cooling-load'() {
    const g = new THREE.Group();
    g.add(box(2.2, 0.08, 1.8, mat('#6B5A48'), 0, 0.04, 0));
    g.add(box(2.2, 1.7, 0.08, mat('#D6CCA8'), 0, 0.89, -0.86));
    g.add(box(0.08, 1.7, 1.8, mat('#C9BC98'), -1.06, 0.89, 0));
    g.add(box(0.03, 0.75, 0.9, new THREE.MeshPhysicalMaterial({ color: '#BFE0F0', transparent: true, opacity: 0.5, emissive: '#F2C879', emissiveIntensity: 0.35 }), -1.0, 1.0, 0.1));
    const ac = box(0.9, 0.28, 0.22, mat('#F4F1EA'), 0.4, 1.45, -0.72); g.add(ac);
    g.add(box(0.7, 0.03, 0.02, mat('#3A3F45'), 0.4, 1.34, -0.6));
    const lamp = box(0.6, 0.04, 0.2, glow('#FFF1C9'), 0.2, 1.7, 0.2); g.add(lamp);
    const person = new THREE.Group(); person.position.set(0.45, 0.08, 0.35); g.add(person);
    const body = cyl(0.13, 0.17, 0.6, mat('#541717'), 16); body.position.y = 0.38; person.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), mat('#D9B48F')); head.position.y = 0.8; person.add(head);
    const cold = streamer(10, '#8FC3E8', [0.4, 1.3, -0.55], [0.4, 0.6, 0.6], 0.6, 0.04); g.add(cold);
    const sunIn = streamer(6, '#F2C879', [-1.7, 1.3, 0.1], [-0.9, 0.9, 0.1], 0.4, 0.035); g.add(sunIn);
    g.userData.spin = t => { cold.userData.tick(t, 0.35); sunIn.userData.tick(t, 0.4); };
    return g;
  }
};

export function mountCarousel(container, modules, { onChange, onOpen, interval = 4500 } = {}) {
  if (!webglAvailable()) return { go() {}, next() {}, prev() {}, dispose() {} };

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 6.2, 9.5);
  camera.lookAt(0, 0.4, 0);
  scene.add(new THREE.HemisphereLight(0xfff4e0, 0x202020, 0.8));
  const key = new THREE.DirectionalLight(0xffffff, 2.0);
  key.position.set(-4, 9, 6); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -12, right: 12, top: 8, bottom: -8 });
  scene.add(key);

  // soft shadow catcher under the models
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.ShadowMaterial({ opacity: 0.28 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -0.24; floor.receiveShadow = true; scene.add(floor);

  const items = modules.map(m => {
    const g = new THREE.Group();
    const model = (models[m.id] || models['solved-examples'])();
    model.scale.setScalar(1.15); g.add(model);
    // a soft glowing ring under each floating model
    const halo = new THREE.Mesh(new THREE.RingGeometry(1.35, 1.6, 64), new THREE.MeshBasicMaterial({ color: '#D6CCA8', transparent: true, opacity: 0.18, side: THREE.DoubleSide }));
    halo.rotation.x = -Math.PI / 2; halo.position.y = -0.2; g.add(halo);
    g.traverse(o => { if (o.isMesh) { o.castShadow = true; } });
    g.userData.model = model;
    scene.add(g);
    return g;
  });

  const n = items.length;
  let current = 0, pos = 0, time = 0, raf = 0, disposed = false, paused = false, timer = 0;
  let SPACING = 5.2;
  const wrap = d => ((d % n) + n + n / 2) % n - n / 2; // shortest signed distance on the ring

  const go = i => {
    current = ((i % n) + n) % n;
    timer = 0;
    onChange?.(current);
  };
  const next = () => go(current + 1);
  const prev = () => go(current - 1);

  const resize = () => {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    // on phones: move the camera back so the middle model fits, and bring the
    // neighbours closer so they only peek in from the sides
    const narrow = camera.aspect < 1.4;
    SPACING = narrow ? 3.9 : 5.2;
    const dist = Math.max(9.5, 2.4 / (Math.tan(THREE.MathUtils.degToRad(16)) * camera.aspect));
    camera.position.set(0, 6.2 * dist / 9.5, dist);
    camera.lookAt(0, 0.4, 0);
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(container); resize();

  // drag / swipe
  let downX = null, moved = 0;
  const el = renderer.domElement;
  el.style.touchAction = 'pan-y';
  el.addEventListener('pointerdown', e => { downX = e.clientX; moved = 0; });
  el.addEventListener('pointermove', e => { if (downX !== null) moved = e.clientX - downX; });
  const up = e => {
    if (downX === null) return;
    const dx = moved; downX = null;
    if (Math.abs(dx) > 40) { dx < 0 ? next() : prev(); return; }
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    if (x > 0.32 && x < 0.68) onOpen?.(current);
    else if (x <= 0.32) prev(); else next();
  };
  el.addEventListener('pointerup', up);
  el.addEventListener('pointerleave', () => { downX = null; });
  container.addEventListener('pointerenter', () => { paused = true; });
  container.addEventListener('pointerleave', () => { paused = false; });

  let visible = true;
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; });
  io.observe(container);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const clock = new THREE.Clock();
  const loop = () => {
    if (disposed) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!visible || document.hidden) return;
    time += dt;
    if (!paused && !reduce) { timer += dt * 1000; if (timer > interval) next(); }
    // ease the ring position toward the current slide
    const target = pos + wrap(current - pos);
    pos += (target - pos) * Math.min(1, dt * 5);
    items.forEach((g, i) => {
      const d = wrap(i - pos);
      const ad = Math.abs(d);
      const s = Math.max(0.45, 1 - ad * 0.38);
      g.position.set(d * SPACING * (ad > 1 ? 0.92 : 1), -Math.min(ad, 2) * 0.15, -Math.min(ad, 2) * 1.6);
      g.scale.setScalar(s);
      g.visible = ad < 2.6;
      g.rotation.y = Math.sin(time * 0.4 + i) * 0.6 - 0.3;
      const model = g.userData.model;
      model.position.y = 0.05 + Math.sin(time * 1.6 + i) * 0.08;
      model.userData.spin?.(time, dt);
    });
    renderer.render(scene, camera);
  };
  loop();
  go(0);

  const handle = {
    go, next, prev,
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      scene.traverse(o => {
        o.geometry?.dispose?.();
        const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
        mats.forEach(m => m.dispose?.());
      });
      envTex.dispose(); pmrem.dispose(); renderer.dispose();
      el.remove();
      untrack();
    }
  };
  const untrack = trackScene(handle);
  return handle;
}
