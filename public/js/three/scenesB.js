// 3D scenes, part B: water supply, centrifugal pump, thermosyphon,
// psychrometric chart, air mixing + cooling coil, cooling-load room,
// heat-balance wall.
import * as THREE from 'three';
import { points, flow, arrow, pipe, polyCurve, sunMesh, edges, heatColor, ground } from './helpers.js';
import * as psy from '../lib/psychro.js';
import { api } from '../api.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

// --------------------------------------------------------- water supply
export function waterSupply({ scene, camera, controls, ui, label }) {
  camera.position.set(9, 6.5, 10.5); controls.target.set(0, 3, 0.5);
  scene.add(ground(36));
  const FLOORS = 5, FH = 1.5; // 1 unit = 2 m (floor height 3 m)
  const glass = new THREE.MeshStandardMaterial({ color: 0x6aa8ff, transparent: true, opacity: 0.08, depthWrite: false });
  for (let i = 0; i < FLOORS; i++) {
    const f = new THREE.Mesh(new THREE.BoxGeometry(6, FH, 4), glass); f.position.set(0, FH / 2 + i * FH, 0);
    scene.add(f, edges(f, 0x38bdf8, 0.25));
  }
  // street main + water service + meter + building main + riser
  const street = polyCurve([V(-12, -0.3, 4), V(12, -0.3, 4)]);
  scene.add(pipe(street, 0.22, 0x0ea5e9, 0.55));
  scene.add(label('Street (city) main', V(-9, 0.3, 4), 'cold'));
  const meter = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.35, 24), new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.6, roughness: 0.3 }));
  meter.position.set(4, 0, 2.8); scene.add(meter, label('Water meter', V(4, 0.6, 2.8)));
  const riserX = 2.6, riserZ = -1.6;
  const service = polyCurve([V(4, -0.3, 4), V(4, 0, 2.8), V(4, 0.15, 1.2), V(riserX, 0.15, 1.2), V(riserX, 0.15, riserZ)]);
  scene.add(pipe(service, 0.1, 0x38bdf8, 0.6));
  scene.add(label('Building supply → building main', V(3.6, 0.5, 1.2), 'cold'));
  const riserTop = FH * (FLOORS - 1) + 0.25;
  const riser = polyCurve([V(riserX, 0.15, riserZ), V(riserX, riserTop, riserZ)]);
  scene.add(pipe(riser, 0.09, 0x38bdf8, 0.6));
  const hotRiser = polyCurve([V(riserX - 0.3, 0.15, riserZ), V(riserX - 0.3, riserTop, riserZ)]);
  scene.add(pipe(hotRiser, 0.08, 0xff6b35, 0.6));
  scene.add(label('Cold riser', V(riserX + 0.5, riserTop + 0.4, riserZ), 'cold'), label('Hot riser (≥150 mm apart)', V(riserX - 1.7, riserTop + 0.4, riserZ), 'hot'));

  const flows = [flow(polyCurve([V(-12, -0.3, 4), V(4, -0.3, 4), V(4, 0, 2.8), V(4, 0.15, 1.2), V(riserX, 0.15, 1.2), V(riserX, 0.15, riserZ), V(riserX, riserTop, riserZ)]), 140, { size: 0.14, color: 0x7dd3fc, speed: 1.2 })];
  const fixtures = [], fLabels = [];
  for (let i = 0; i < FLOORS; i++) {
    const y = i * FH + 0.25;
    const branch = polyCurve([V(riserX, y, riserZ), V(-1.6, y, riserZ), V(-1.6, y + 0.35, riserZ)]);
    scene.add(pipe(branch, 0.05, 0x38bdf8, 0.6));
    flows.push(flow(branch, 28, { size: 0.1, color: 0x7dd3fc, speed: 0.8 }));
    const fx = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.3, 0.45), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, emissive: 0x22c55e, emissiveIntensity: 0.5 }));
    fx.position.set(-1.9, y + 0.5, riserZ); scene.add(fx); fixtures.push(fx);
    const l = label('', V(-3.3, y + 0.55, riserZ)); scene.add(l); fLabels.push(l);
  }
  scene.add(label('Fixture branch', V(0.4, 0.55, riserZ - 0.2)));
  flows.forEach(f => scene.add(f.object));

  const st = { Ps: 400, Pf: 60, Pmin: 100 };
  const out = ui.readout();
  const refresh = () => {
    const lines = [];
    fixtures.forEach((fx, i) => {
      const h = i * 3 + 1; // metres above street
      const P = st.Ps - st.Pf * (0.6 + 0.4 * i / (FLOORS - 1)) - 1000 * 9.81 * h / 1000;
      const ok = P >= st.Pmin;
      fx.material.emissive.set(ok ? 0x22c55e : 0xef4444);
      fLabels[i].element.textContent = `Floor ${i + 1}: ${P.toFixed(0)} kPa ${ok ? '✓' : '✗'}`;
      fLabels[i].element.className = `label3d ${ok ? 'cold' : 'hot'}`;
      lines.push(`F${i + 1} h=${h} m → ${P.toFixed(0)} kPa`);
    });
    const hmax = (st.Ps - st.Pf - st.Pmin) * 1000 / 9810;
    out.textContent = `P = P street − ΔP friction − ρgh\n${lines.join('\n')}\nMax height served ≈ ${hmax.toFixed(1)} m`;
  };
  ui.slider({ label: 'Street pressure', min: 150, max: 600, step: 10, value: 400, unit: 'kPa', onChange: v => { st.Ps = v; refresh(); } });
  ui.slider({ label: 'Friction losses (top floor)', min: 0, max: 150, step: 5, value: 60, unit: 'kPa', onChange: v => { st.Pf = v; refresh(); } });
  ui.slider({ label: 'Minimum at fixture', min: 50, max: 200, step: 10, value: 100, unit: 'kPa', onChange: v => { st.Pmin = v; refresh(); } });

  return { update(dt) { flows.forEach(f => f.update(dt)); } };
}

// --------------------------------------------------- centrifugal pump
export function pump({ scene, camera, controls, ui, label }) {
  camera.position.set(4, 4, 7); controls.target.set(0, 0, 0);
  const casing = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 0.9, 64, 1, true), new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
  casing.rotation.x = Math.PI / 2; scene.add(casing, edges(casing, 0x7dd3fc, 0.2));
  const back = new THREE.Mesh(new THREE.CircleGeometry(2.1, 64), new THREE.MeshStandardMaterial({ color: 0x334155, side: THREE.DoubleSide }));
  back.position.z = -0.45; scene.add(back);
  // volute (spiral) tube
  const spiral = new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => { const a = (i / 39) * Math.PI * 2 * 0.95; const r = 1.75 + (i / 39) * 0.3; return V(Math.cos(a) * r, Math.sin(a) * r, 0); }));
  scene.add(pipe(spiral, 0.22, 0x38bdf8, 0.18, 120));
  const outA = Math.PI * 2 * 0.95;
  const outStart = V(Math.cos(outA) * 2.05, Math.sin(outA) * 2.05, 0);
  const outlet = polyCurve([outStart, V(outStart.x + 0.6, outStart.y + 0.2, 0), V(outStart.x + 3.2, outStart.y + 0.2, 0)]);
  // fix: discharge tangent to volute (going +x near bottom-right)
  scene.add(pipe(outlet, 0.3, 0x94a3b8, 0.3));
  const inlet = polyCurve([V(0, 0, 4), V(0, 0, 0.2)]);
  scene.add(pipe(inlet, 0.45, 0x94a3b8, 0.25));
  scene.add(label('Suction (eye of impeller)', V(0, 0.8, 3.2), 'cold'), label('Discharge (pressure head)', V(outStart.x + 2.6, outStart.y + 0.8, 0), 'hot'), label('Volute', V(-2.4, 1.6, 0)), label('Impeller', V(0, -1.2, 0.6)));

  const imp = new THREE.Group(); scene.add(imp);
  imp.add(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.7, 24).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0xff6b35, metalness: 0.6, roughness: 0.3 })));
  const shroud = new THREE.Mesh(new THREE.CircleGeometry(1.55, 48), new THREE.MeshStandardMaterial({ color: 0xf97316, metalness: 0.5, side: THREE.DoubleSide }));
  shroud.position.z = -0.33; imp.add(shroud);
  for (let i = 0; i < 6; i++) {
    const shape = new THREE.Shape();
    const pts = Array.from({ length: 10 }, (_, k) => { const r = 0.35 + (k / 9) * 1.2; const a = -(k / 9) * 0.9; return new THREE.Vector2(Math.cos(a) * r, Math.sin(a) * r); });
    shape.moveTo(pts[0].x, pts[0].y); pts.forEach(p => shape.lineTo(p.x, p.y));
    for (let k = 9; k >= 0; k--) { const p = pts[k]; const nrm = new THREE.Vector2(-p.y, p.x).normalize().multiplyScalar(0.06); shape.lineTo(p.x + nrm.x, p.y + nrm.y); }
    const vane = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.6, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: 0xfb923c, metalness: 0.6, roughness: 0.3 }));
    vane.position.z = -0.3; vane.rotation.z = (i / 6) * Math.PI * 2; imp.add(vane);
  }

  const N = 260;
  const P = points(N, { size: 0.12, vertexColors: true });
  const pp = P.geometry.attributes.position, pc = P.geometry.attributes.color;
  const seed = Array.from({ length: N }, () => ({ s: Math.random(), a0: Math.random() * Math.PI * 2, j: (Math.random() - 0.5) * 0.3 }));
  scene.add(P);
  const bubbles = Array.from({ length: 24 }, () => { const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })); b.userData = { life: Math.random(), a: Math.random() * 6.28 }; scene.add(b); return b; });

  const st = { rpm: 1450, cav: false, mode: 'single' };
  const out = ui.readout();
  const refresh = () => {
    const modeTxt = { single: 'Single pump', series: 'Series: same flow, head doubled', parallel: 'Parallel: flow increases (less than double), same head' }[st.mode];
    out.textContent = `Speed: ${st.rpm} rpm\nMechanical energy → pressure energy (head)\n${modeTxt}\n${st.cav ? '⚠ Cavitation: suction pressure < vapour pressure.\nBubbles form, then implode → noise, vibration, erosion, drop in discharge pressure.' : 'Suction pressure above vapour pressure ✓'}`;
    bubbles.forEach(b => (b.visible = st.cav));
  };
  ui.slider({ label: 'Impeller speed', min: 0, max: 3000, step: 50, value: 1450, unit: 'rpm', onChange: v => { st.rpm = v; refresh(); } });
  ui.select({ label: 'Arrangement', value: 'single', options: [{ value: 'single', label: 'Single pump' }, { value: 'series', label: 'Two pumps in series' }, { value: 'parallel', label: 'Two pumps in parallel' }], onChange: v => { st.mode = v; refresh(); } });
  ui.toggle({ label: 'Show cavitation', value: false, onChange: v => { st.cav = v; refresh(); } });

  const c = new THREE.Color(), tmp = new THREE.Vector3();
  return {
    update(dt, t) {
      const w = st.rpm / 60 * Math.PI * 2 * 0.12;
      imp.rotation.z -= w * dt;
      const sp = st.rpm / 1450 * 0.22;
      seed.forEach((p, i) => {
        p.s += dt * sp; if (p.s > 1) p.s = 0;
        let x, y, z, heat;
        if (p.s < 0.25) { const u = p.s / 0.25; x = Math.cos(p.a0) * 0.3 * (1 - u) ; y = Math.sin(p.a0) * 0.3 * (1 - u); z = 4 - u * 3.9; heat = 0; }
        else if (p.s < 0.7) { const u = (p.s - 0.25) / 0.45; const r = 0.35 + u * 1.55; const a = outA - (1 - u) * (3.5 + p.a0 * 0.4); x = Math.cos(a) * r; y = Math.sin(a) * r; z = p.j; heat = u * 0.7; }
        else { const u = (p.s - 0.7) / 0.3; outlet.getPointAt(u, tmp); x = tmp.x; y = tmp.y + p.j * 0.5; z = p.j; heat = 0.7 + u * 0.3; }
        pp.setXYZ(i, x, y, z);
        heatColor(heat, c); pc.setXYZ(i, c.r, c.g, c.b);
      });
      pp.needsUpdate = true; pc.needsUpdate = true;
      bubbles.forEach(b => {
        const d = b.userData; d.life += dt * 0.8; if (d.life > 1) { d.life = 0; d.a = Math.random() * 6.28; }
        const r = 0.45 + d.life * 0.6; b.position.set(Math.cos(d.a) * r, Math.sin(d.a) * r, 0.25);
        b.scale.setScalar(d.life < 0.75 ? 1 + d.life : Math.max(0.01, (1 - d.life) * 7));
      });
    }
  };
}

// ---------------------------------------------- thermosyphon heater
export function thermosyphon({ scene, camera, controls, ui, label }) {
  camera.position.set(5.5, 3.6, 6.5); controls.target.set(0, 1.9, 0);
  scene.add(ground(30));
  const tilt = -0.65;
  const col = new THREE.Group(); col.position.set(0, 1.1, 0); col.rotation.x = tilt; scene.add(col);
  const box = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.18, 2.2), new THREE.MeshStandardMaterial({ color: 0x334155 }));
  const absorber = new THREE.Mesh(new THREE.BoxGeometry(3, 0.02, 2), new THREE.MeshStandardMaterial({ color: 0x0b1020, metalness: 0.4, roughness: 0.35, emissive: 0x220a00 }));
  absorber.position.y = 0.1;
  const glazing = new THREE.Mesh(new THREE.BoxGeometry(3.05, 0.02, 2.05), new THREE.MeshStandardMaterial({ color: 0xbfdbfe, transparent: true, opacity: 0.2, depthWrite: false }));
  glazing.position.y = 0.22;
  col.add(box, absorber, glazing);
  for (let i = 0; i < 7; i++) { const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2, 10), new THREE.MeshStandardMaterial({ color: 0xb45309, metalness: 0.7 })); tube.rotation.x = Math.PI / 2; tube.position.set(-1.35 + i * 0.45, 0.14, 0); col.add(tube); }
  col.add(label('Glazing', V(1.8, 0.4, -0.9)), label('Absorber plate + tubes', V(-1.7, 0.3, 0.9)));
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 3, 32), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.6, roughness: 0.3 }));
  tank.rotation.z = Math.PI / 2; scene.add(tank);
  const tankLbl = label('Storage tank (above collector)', V(0, 0, 0)); scene.add(tankLbl);
  const sun = sunMesh(0.6); sun.position.set(-4, 5.5, 4); scene.add(sun);
  // collector corner points in world space
  const top = new THREE.Vector3(1.6, 0.14, -1).applyEuler(col.rotation).add(col.position);
  const bot = new THREE.Vector3(1.6, 0.14, 1).applyEuler(col.rotation).add(col.position);
  let loopFlow = null, pipes = [];
  const st = { G: 800, H: 1.0 };
  const rho = T => 1000 - 0.0178 * Math.pow(Math.abs(T - 4), 1.7);
  const out = ui.readout();
  const rebuild = () => {
    pipes.forEach(p => { scene.remove(p); p.geometry.dispose(); }); pipes = [];
    if (loopFlow) scene.remove(loopFlow.object);
    const ty = top.y + st.H + 0.4;
    tank.position.set(0.2, ty, top.z - 0.3);
    tankLbl.position.set(0.2, ty + 0.9, top.z - 0.3);
    const riser = [bot.clone().add(V(0, 0, 0)), top.clone(), V(top.x + 0.4, top.y, top.z), V(1.7, ty + 0.25, top.z - 0.3), V(1.3, ty + 0.25, top.z - 0.3)];
    const down = [V(-0.9, ty - 0.3, top.z - 0.3), V(-1.9, ty - 0.3, top.z - 0.3), V(-1.9, bot.y, bot.z + 0.2), V(1.6, bot.y, bot.z + 0.2), bot.clone()];
    const loopPts = [...riser, ...down];
    const curve = polyCurve(loopPts);
    const hotPipe = pipe(polyCurve(riser), 0.07, 0xff6b35, 0.55), coldPipe = pipe(polyCurve(down), 0.07, 0x38bdf8, 0.55);
    pipes.push(hotPipe, coldPipe); scene.add(hotPipe, coldPipe);
    const split = curve.getLength() ? polyCurve(riser).getLength() / curve.getLength() : 0.5;
    loopFlow = flow(curve, 160, { size: 0.13, speed: 0.4, closed: true, colorAt: (u, c) => heatColor(u < split ? 0.35 + 0.65 * Math.min(1, u / split) * st.G / 1000 : Math.max(0, 0.35 - (u - split) * 0.8) * st.G / 1000 + 0.02, c) });
    scene.add(loopFlow.object);
    update();
  };
  const update = () => {
    const Thot = 20 + 55 * st.G / 800, Tc = 20;
    const dp = (rho(Tc) - rho(Thot)) * 9.81 * st.H;
    if (loopFlow) loopFlow.state.speed = 0.05 + Math.sqrt(Math.max(dp, 0)) * 0.05;
    absorber.material.emissive = heatColor(st.G / 1100, absorber.material.emissive); absorber.material.emissiveIntensity = 0.35;
    out.textContent = `Hot riser ≈ ${Thot.toFixed(0)} °C → ρ = ${rho(Thot).toFixed(1)} kg/m³\nCold downcomer 20 °C → ρ = ${rho(Tc).toFixed(1)} kg/m³\nΔp = (ρc − ρh)·g·H = ${dp.toFixed(0)} Pa\nPassive system: no pump needed`;
  };
  ui.slider({ label: 'Solar radiation G', min: 0, max: 1000, step: 25, value: 800, unit: 'W/m²', onChange: v => { st.G = v; update(); } });
  ui.slider({ label: 'Tank height above collector H', min: 0.3, max: 2, step: 0.1, value: 1, unit: 'm', onChange: v => { st.H = v; rebuild(); } });
  rebuild();
  return { update(dt) { loopFlow?.update(dt); } };
}

// ------------------------------------------ psychrometric chart (3D)
export function psychroChart({ scene, camera, controls, ui, label }) {
  const TX = t => (t + 5) * 0.2 - 5.5, WY = w => w * 230;
  camera.position.set(1, 4, 12); controls.target.set(0, 3, 0);
  const chart = new THREE.Group(); scene.add(chart);
  const line = (pts, color, opacity = 1, dashed = false) => {
    const g = new THREE.BufferGeometry().setFromPoints(pts);
    const m = dashed ? new THREE.LineDashedMaterial({ color, dashSize: 0.15, gapSize: 0.1, transparent: true, opacity }) : new THREE.LineBasicMaterial({ color, transparent: true, opacity });
    const l = new THREE.Line(g, m); if (dashed) l.computeLineDistances(); chart.add(l); return l;
  };
  // background plate
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 7.6), new THREE.MeshStandardMaterial({ color: 0x0b1324, transparent: true, opacity: 0.85 }));
  plate.position.set(0, 3.45, -0.05); chart.add(plate);
  // grid
  for (let t = -5; t <= 50; t += 5) { line([V(TX(t), 0, 0), V(TX(t), WY(0.03), 0)], 0x1e3a5f, 0.8); chart.add(label(`${t}`, V(TX(t), -0.3, 0), 'plain')); }
  for (let w = 0; w <= 0.03; w += 0.005) { line([V(TX(-5), WY(w), 0), V(TX(50), WY(w), 0)], 0x1e3a5f, 0.8); chart.add(label(w.toFixed(3), V(TX(50) + 0.55, WY(w), 0), 'plain')); }
  chart.add(label('Dry-bulb temperature (°C)', V(0, -0.8, 0), 'plain'), label('ω (kg/kg d.a.)', V(TX(50) + 0.6, WY(0.03) + 0.4, 0), 'plain'));
  // saturation + RH lines
  const curve = rh => { const pts = []; for (let t = -5; t <= 50; t += 0.5) { const w = psy.wFromRH(t, rh); if (w > 0.03) break; pts.push(V(TX(t), WY(w), 0.01)); } return pts; };
  // filled region under saturation
  const sat = curve(1);
  const shape = new THREE.Shape(); shape.moveTo(TX(-5), 0); sat.forEach(p => shape.lineTo(p.x, p.y)); shape.lineTo(sat[sat.length - 1].x, 0); shape.lineTo(TX(50), 0); shape.lineTo(TX(-5), 0);
  const fill = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color: 0x14b8a6, transparent: true, opacity: 0.08, side: THREE.DoubleSide }));
  chart.add(fill);
  const satLine = line(sat, 0x2dd4bf, 1);
  chart.add(label('Saturation line (100% RH)', sat[Math.floor(sat.length * 0.75)].clone().add(V(-1.4, 0.3, 0)), 'cold'));
  [0.2, 0.4, 0.6, 0.8].forEach(rh => { const p = curve(rh); line(p, 0x5eead4, 0.45); chart.add(label(`${rh * 100}%`, p[p.length - 1].clone().add(V(0.2, 0.1, 0)), 'plain')); });
  // wet-bulb lines
  for (let twb = 0; twb <= 30; twb += 5) {
    const pts = [];
    for (let t = twb; t <= 50; t += 1) { const w = psy.wFromWetBulb(t, twb); if (w < 0) break; pts.push(V(TX(t), WY(w), 0.01)); }
    if (pts.length > 1) line(pts, 0xa78bfa, 0.5, true);
  }
  chart.add(label('— — wet-bulb lines', V(TX(-2), WY(0.028), 0), 'plain'));

  // state point
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 24, 24), new THREE.MeshStandardMaterial({ color: 0xff6b35, emissive: 0xff6b35, emissiveIntensity: 0.9 }));
  chart.add(dot);
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.26, 32), new THREE.MeshBasicMaterial({ color: 0xffb38a, transparent: true, side: THREE.DoubleSide }));
  chart.add(halo);
  const guides = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineDashedMaterial({ color: 0xfbbf24, dashSize: 0.12, gapSize: 0.08 }));
  chart.add(guides);
  const proc = new THREE.Group(); chart.add(proc);
  const endDot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.9 }));
  proc.add(endDot);
  const procLine = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x38bdf8 }));
  proc.add(procLine);
  const lA = label('A', V()), lB = label('B', V(), 'cold'); chart.add(lA); proc.add(lB);

  const st = { t: 30, rh: 50, proc: 'none' };
  const out = ui.readout();
  const refresh = () => {
    const s = psy.stateFromRH(st.t, st.rh / 100);
    const A = V(TX(s.t), WY(s.w), 0.05);
    dot.position.copy(A); halo.position.copy(A); lA.position.copy(A).add(V(0.25, 0.3, 0));
    const pts = [A, V(A.x, 0, 0.05), A, V(TX(50), A.y, 0.05), A, V(TX(s.tdp), A.y, 0.05), A, V(TX(s.twb), WY(psy.wFromRH(s.twb, 1)), 0.05)];
    guides.geometry.dispose(); guides.geometry = new THREE.BufferGeometry().setFromPoints(pts); guides.computeLineDistances();
    let txt = `State A\nDBT  = ${s.t.toFixed(1)} °C\nRH   = ${st.rh} %\nω    = ${s.w.toFixed(5)} kg/kg\nWBT  = ${s.twb.toFixed(1)} °C\nDPT  = ${s.tdp.toFixed(1)} °C\nh    = ${s.h.toFixed(1)} kJ/kg\nv    = ${s.v.toFixed(3)} m³/kg\nWBD  = ${(s.t - s.twb).toFixed(1)} K`;
    proc.visible = st.proc !== 'none';
    if (proc.visible) {
      let t2 = s.t, w2 = s.w, name = '';
      if (st.proc === 'heat') { t2 = s.t + 10; name = 'Sensible heating (ω constant)'; }
      if (st.proc === 'cool') { t2 = Math.max(s.tdp + 0.5, s.t - 10); name = 'Sensible cooling (above dew point)'; }
      if (st.proc === 'cooldehum') { t2 = Math.max(5, s.tdp - 6); w2 = Math.min(s.w, psy.wFromRH(t2, 0.95)); t2 += 2; name = 'Cooling & dehumidifying (summer)'; }
      if (st.proc === 'heathum') { t2 = s.t + 8; w2 = Math.min(psy.wFromRH(t2, 0.95), s.w + 0.004); name = 'Heating & humidifying (winter)'; }
      const B = V(TX(t2), WY(w2), 0.06);
      endDot.position.copy(B); lB.position.copy(B).add(V(0.25, -0.3, 0));
      procLine.geometry.dispose(); procLine.geometry = new THREE.BufferGeometry().setFromPoints([A, B]);
      const sB = psy.stateFromW(t2, w2);
      txt += `\n\n${name}\nB: ${t2.toFixed(1)} °C, RH ${(sB.rh * 100).toFixed(0)} %, ω ${w2.toFixed(4)}`;
    }
    out.textContent = txt;
  };
  ui.slider({ label: 'Dry-bulb temperature', min: 0, max: 45, step: 0.5, value: 30, unit: '°C', onChange: v => { st.t = v; refresh(); } });
  ui.slider({ label: 'Relative humidity', min: 5, max: 100, step: 1, value: 50, unit: '%', onChange: v => { st.rh = v; refresh(); } });
  ui.select({ label: 'Show a process', value: 'none', options: [{ value: 'none', label: 'None' }, { value: 'heat', label: 'Sensible heating' }, { value: 'cool', label: 'Sensible cooling' }, { value: 'cooldehum', label: 'Cooling & dehumidifying' }, { value: 'heathum', label: 'Heating & humidifying' }], onChange: v => { st.proc = v; refresh(); } });
  return {
    update(dt, t) {
      halo.scale.setScalar(1 + (Math.sin(t * 4) + 1) * 0.35); halo.material.opacity = 0.8 - (Math.sin(t * 4) + 1) * 0.3;
      guides.material.dashOffset = -t * 0.3;
      chart.rotation.y = Math.sin(t * 0.25) * 0.08;
    }
  };
}

// ------------------------------------------- mixing + cooling coil
export function mixingDuct({ scene, camera, controls, ui, label }) {
  camera.position.set(1.5, 6, 8.5); controls.target.set(1.2, 0.6, 0);
  scene.add(ground(30));
  const c1 = new THREE.CatmullRomCurve3([V(-7, 0.8, -3.2), V(-3, 0.8, -2.2), V(-0.6, 0.8, -0.3), V(0, 0.8, 0)]);
  const c2 = new THREE.CatmullRomCurve3([V(-7, 0.8, 3.2), V(-3, 0.8, 2.2), V(-0.6, 0.8, 0.3), V(0, 0.8, 0)]);
  const c3 = polyCurve([V(0, 0.8, 0), V(7.5, 0.8, 0)]);
  scene.add(pipe(c1, 0.45, 0x94a3b8, 0.08), pipe(c2, 0.45, 0x94a3b8, 0.08), pipe(c3, 0.6, 0x94a3b8, 0.08));
  // cooling coil (fins)
  const coil = new THREE.Group(); coil.position.set(4, 0.8, 0); scene.add(coil);
  for (let i = 0; i < 9; i++) { const fin = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.3, 1.3), new THREE.MeshStandardMaterial({ color: 0x93c5fd, metalness: 0.8, roughness: 0.25 })); fin.position.x = -0.4 + i * 0.1; coil.add(fin); }
  const tubeMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, emissive: 0x1d4ed8, emissiveIntensity: 0.4 });
  for (let k = 0; k < 3; k++) { const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 10), tubeMat); tb.rotation.z = Math.PI / 2; tb.position.set(0, -0.4 + k * 0.4, 0); coil.add(tb); }
  const tray = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.08, 1.4), new THREE.MeshStandardMaterial({ color: 0x475569 })); tray.position.set(4, -0.4, 0); scene.add(tray);
  scene.add(label('Stream 1', V(-6.5, 1.7, -3.2), 'cold'), label('Stream 2', V(-6.5, 1.7, 3.2), 'hot'), label('Mixing (state 3)', V(1.2, 1.9, 0)), label('Cooling coil', V(4, 2, 0)), label('Supply air', V(7, 1.9, 0)));
  const st = { V1: 30, t1: 15, V2: 12, t2: 30, rh: 50, ts: 10 };
  const col1 = new THREE.Color(), col2 = new THREE.Color(), col3 = new THREE.Color(), col4 = new THREE.Color();
  const tc = t => (t - 5) / 35;
  const f1 = flow(c1, 90, { size: 0.24, speed: 1, jitter: 0.45, colorAt: (u, c) => c.copy(col1) });
  const f2 = flow(c2, 90, { size: 0.24, speed: 1, jitter: 0.45, colorAt: (u, c) => c.copy(col2) });
  const f3 = flow(c3, 200, { size: 0.24, speed: 1.2, jitter: 0.7, colorAt: (u, c) => (u < 0.47 ? c.copy(col3) : c.copy(col4)) });
  scene.add(f1.object, f2.object, f3.object);
  const drops = Array.from({ length: 18 }, () => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), new THREE.MeshBasicMaterial({ color: 0x7dd3fc })); d.userData = { y: Math.random(), x: 3.6 + Math.random() * 0.8, z: (Math.random() - 0.5) * 1.1 }; scene.add(d); return d; });
  const out = ui.readout();
  let cond = false;
  const refresh = () => {
    const w1 = psy.wFromRH(st.t1, st.rh / 100), w2 = psy.wFromRH(st.t2, st.rh / 100);
    const m1 = st.V1 / psy.specificVolume(st.t1, w1), m2 = st.V2 / psy.specificVolume(st.t2, w2), m3 = m1 + m2;
    const t3 = (m1 * st.t1 + m2 * st.t2) / m3, w3 = (m1 * w1 + m2 * w2) / m3;
    const s3 = psy.stateFromW(t3, w3);
    const BPF = 0.15; const t4 = st.ts + BPF * (t3 - st.ts);
    cond = st.ts < s3.tdp;
    const wsCoil = psy.wFromRH(st.ts, 1); const w4 = cond ? wsCoil + BPF * (w3 - wsCoil) : w3;
    heatColor(tc(st.t1), col1); heatColor(tc(st.t2), col2); heatColor(tc(t3), col3); heatColor(tc(t4), col4);
    tubeMat.emissiveIntensity = 0.2 + (25 - st.ts) / 25;
    out.textContent = `ṁa₁ = ${m1.toFixed(1)}  ṁa₂ = ${m2.toFixed(1)} kg/min\nt₃ = Σṁt/Σṁ = ${t3.toFixed(1)} °C\nω₃ = ${w3.toFixed(5)} kg/kg\nRH₃ = ${(s3.rh * 100).toFixed(0)} %  DPT₃ = ${s3.tdp.toFixed(1)} °C\n\nCoil surface ts = ${st.ts} °C (BPF 0.15)\nLeaving air ≈ ${t4.toFixed(1)} °C, ω = ${w4.toFixed(4)}\n${cond ? 'ts < dew point → wet coil:\ncooling + dehumidifying 💧' : 'ts ≥ dew point → dry coil:\nsensible cooling only'}`;
    drops.forEach(d => (d.visible = cond));
  };
  ui.slider({ label: 'Stream 1 flow', min: 5, max: 60, value: 30, unit: 'm³/min', onChange: v => { st.V1 = v; refresh(); } });
  ui.slider({ label: 'Stream 1 DBT', min: 5, max: 40, value: 15, unit: '°C', onChange: v => { st.t1 = v; refresh(); } });
  ui.slider({ label: 'Stream 2 flow', min: 5, max: 60, value: 12, unit: 'm³/min', onChange: v => { st.V2 = v; refresh(); } });
  ui.slider({ label: 'Stream 2 DBT', min: 5, max: 40, value: 30, unit: '°C', onChange: v => { st.t2 = v; refresh(); } });
  ui.slider({ label: 'RH of both streams', min: 10, max: 95, value: 50, unit: '%', onChange: v => { st.rh = v; refresh(); } });
  ui.slider({ label: 'Coil surface temperature', min: 2, max: 25, value: 10, unit: '°C', onChange: v => { st.ts = v; refresh(); } });
  return {
    update(dt) {
      f1.state.speed = 0.3 + st.V1 / 30; f2.state.speed = 0.3 + st.V2 / 30; f3.state.speed = 0.3 + (st.V1 + st.V2) / 40;
      f1.update(dt); f2.update(dt); f3.update(dt);
      drops.forEach(d => { const u = d.userData; u.y += dt * 0.8; if (u.y > 1) { u.y = 0; u.x = 3.6 + Math.random() * 0.8; } d.position.set(u.x, 0.15 - u.y * 0.55, u.z); });
    }
  };
}

// ------------------------------------------------ cooling load room
export function coolingRoom({ scene, camera, controls, ui, label }) {
  camera.position.set(5.5, 5.5, 8.5); controls.target.set(1.4, 0.9, 0);
  scene.add(ground(36));
  const room = new THREE.Group(); room.position.set(-2, 0, 0); scene.add(room);
  const W = 5, D = 4, H = 1.6;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.08, D), new THREE.MeshStandardMaterial({ color: 0x334155 })); floor.receiveShadow = true; room.add(floor);
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  const back = new THREE.Mesh(new THREE.BoxGeometry(W, H, 0.08), wallMat); back.position.set(0, H / 2, -D / 2); room.add(back);
  const left = new THREE.Mesh(new THREE.BoxGeometry(0.08, H, D), wallMat); left.position.set(-W / 2, H / 2, 0); room.add(left);
  const ceilingEdge = edges(new THREE.Mesh(new THREE.BoxGeometry(W, H, D)), 0x38bdf8, 0.3); ceilingEdge.position.y = H / 2; room.add(ceilingEdge);
  const win = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.8, 0.1), new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 0.6, transparent: true, opacity: 0.7 }));
  win.position.set(0.6, 0.9, -D / 2); room.add(win);
  const sun = sunMesh(0.6); sun.position.set(1, 5, -7); scene.add(sun);
  const rays = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([V(-1, 5, -7), V(-1.4 + 0.6, 0.9, -D / 2), V(-1, 5, -7), V(-0.8, 0.6, -D / 2), V(-1, 5, -7), V(-2.6, 1.6, -D / 2)]), new THREE.LineDashedMaterial({ color: 0xffd166, dashSize: 0.3, gapSize: 0.2 }));
  rays.computeLineDistances(); scene.add(rays);
  const lights = []; for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.3), new THREE.MeshStandardMaterial({ color: 0xfff7d6, emissive: 0xfff1b8, emissiveIntensity: 1.4 })); l.position.set(-1.5 + (i % 2) * 3, H - 0.05, -0.9 + Math.floor(i / 2) * 1.8); room.add(l); lights.push(l); }
  const duct = new THREE.Mesh(new THREE.BoxGeometry(W, 0.22, 0.4), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.5 })); duct.position.set(0, H + 0.12, 0.6); room.add(duct);
  const people = new THREE.Group(); room.add(people);
  const personGeo = new THREE.CapsuleGeometry(0.11, 0.35, 4, 10), headGeo = new THREE.SphereGeometry(0.1, 12, 12);
  const pmat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0x7c2d12, emissiveIntensity: 0.4 });
  const desk = new THREE.MeshStandardMaterial({ color: 0x64748b });
  const setPeople = n => {
    people.clear();
    for (let i = 0; i < n; i++) {
      const g = new THREE.Group(); const cols = 6;
      g.position.set(-2 + (i % cols) * 0.8, 0, -1.3 + Math.floor(i / cols) * 0.75);
      const b = new THREE.Mesh(personGeo, pmat); b.position.y = 0.3; const h = new THREE.Mesh(headGeo, pmat); h.position.y = 0.62;
      const pc = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.03), desk); pc.position.set(0, 0.45, 0.25);
      g.add(b, h, pc); people.add(g);
    }
  };
  // infiltration + ventilation particles
  const inf = flow(polyCurve([V(-W / 2 - 1.5, 0.5, 1.2), V(-W / 2, 0.5, 1.2), V(0, 0.4, 1.6)]), 40, { size: 0.12, color: 0xfb923c, speed: 0.6, jitter: 0.2 });
  const ven = flow(polyCurve([V(-W / 2 - 1.5, H + 0.12, 0.6), V(W / 2 - 0.5, H + 0.12, 0.6), V(W / 2 - 0.5, 0.6, 0.6)]), 60, { size: 0.12, color: 0x67e8f9, speed: 0.8, jitter: 0.06 });
  room.add(inf.object, ven.object);
  room.add(label('Solar + transmission gain (glass)', V(0.6, 1.6, -D / 2)), label('People: sensible + latent', V(-0.6, 0.95, -1.3), 'hot'), label('Lights (sensible)', V(1.5, H + 0.4, 0.9)), label('Infiltration', V(-W / 2 - 1, 0.9, 1.2), 'hot'), label('Fresh air (ventilation)', V(-W / 2 - 1, H + 0.5, 0.6), 'cold'));

  // 3D bar chart of the load breakdown
  const chart = new THREE.Group(); chart.position.set(3.5, 0, -1.9); scene.add(chart);
  const keys = ['walls', 'glass', 'partitions', 'infiltration', 'people', 'lights', 'equipment', 'ventilation'];
  const colors = [0xb45309, 0x38bdf8, 0x64748b, 0xfb923c, 0xf97316, 0xfde047, 0xa855f7, 0x14b8a6];
  const bars = keys.map((k, i) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1, 0.34), new THREE.MeshStandardMaterial({ color: colors[i], emissive: colors[i], emissiveIntensity: 0.25 }));
    m.position.set(0, 0.5, i * 0.55); chart.add(m);
    const l = label(k, V(m.position.x, 0, m.position.z), 'plain'); l.element.style.fontSize = '0.62rem'; chart.add(l);
    return { m, l, target: 0.1, k };
  });
  chart.add(label('Load breakdown (kW) from the API', V(0, 2.2, 1.9)));

  const st = { N: 15, to: 40, lights: 15, glass: 2.5 };
  const out = ui.readout(); out.textContent = 'Calculating on the server…';
  let timer = null, seq = 0;
  const recompute = () => {
    clearTimeout(timer);
    timer = setTimeout(async () => {
      const my = ++seq;
      try {
        const r = await api.calc('coolingLoad', { N: st.N, to: st.to, lights: st.lights, glass: st.glass });
        if (my !== seq) return;
        const get = (lbl, unit) => r.results.find(x => x.label === lbl && (!unit || x.unit === unit))?.value;
        bars.forEach(b => { const v = r.breakdown[b.k]; b.target = Math.max(0.05, v * 0.4); b.l.element.textContent = `${b.k}\n${v.toFixed(2)}`; b.l.element.style.whiteSpace = 'pre'; b.l.element.style.textAlign = 'center'; });
        out.textContent = `API: POST /api/calculators/coolingLoad\nRSH  = ${get('RSH')} kW\nRLH  = ${get('RLH')} kW\nRTH  = ${get('RTH')} kW\nOATH = ${get('OATH')} kW\nGTH  = ${get('GTH', 'kW')} kW = ${get('GTH', 'TR')} TR`;
      } catch (e) { out.textContent = 'Could not reach the server: ' + e.message; }
    }, 180);
  };
  ui.slider({ label: 'Persons (office work)', min: 1, max: 30, value: 15, onChange: v => { st.N = v; setPeople(v); recompute(); } });
  ui.slider({ label: 'Outdoor DBT', min: 26, max: 48, value: 40, unit: '°C', onChange: v => { st.to = v; recompute(); } });
  ui.slider({ label: 'Lighting', min: 5, max: 35, value: 15, unit: 'W/m²', onChange: v => { st.lights = v; lights.forEach(l => (l.material.emissiveIntensity = v / 12)); recompute(); } });
  ui.slider({ label: 'Glass gain', min: 0, max: 6, step: 0.1, value: 2.5, unit: 'kW', onChange: v => { st.glass = v; win.material.emissiveIntensity = 0.2 + v / 4; recompute(); } });

  return {
    update(dt, t) {
      inf.update(dt); ven.update(dt);
      rays.material.dashOffset -= dt;
      bars.forEach(b => { const h = THREE.MathUtils.lerp(b.m.scale.y, b.target, 0.08); b.m.scale.y = h; b.m.position.y = h / 2; b.l.position.y = h + 0.25; });
      people.children.forEach((p, i) => (p.position.y = Math.abs(Math.sin(t * 2 + i)) * 0.02));
    },
    dispose() { clearTimeout(timer); }
  };
}

// ----------------------------------------- heat balance method wall
export function heatBalanceWall({ scene, camera, controls, ui, label }) {
  camera.position.set(2, 4, 10); controls.target.set(0, 2, 0);
  scene.add(ground(30));
  const geo = new THREE.BoxGeometry(1.2, 4, 4, 20, 1, 1);
  const cols = new Float32Array(geo.attributes.position.count * 3); geo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  const wall = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9 })); wall.position.y = 2; scene.add(wall);
  const sun = sunMesh(0.6); sun.position.set(-6, 6.5, 1); scene.add(sun);
  const rays = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([sun.position, V(-0.6, 3, 1), sun.position, V(-0.6, 1.5, -1), sun.position, V(-0.6, 0.8, 1.2)]), new THREE.LineDashedMaterial({ color: 0xffd166, dashSize: 0.3, gapSize: 0.2 }));
  rays.computeLineDistances(); scene.add(rays);
  const profile = new THREE.Line(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0xffffff }));
  scene.add(profile);
  const nodes = [0, 1, 2, 3, 4].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 0.5 })); scene.add(m); return m; });
  const nl = ['t sa', 't o', 't so', 't si', 't i'].map(n => { const l = label(n, V()); scene.add(l); return l; });
  const steps = [['1 Outside-face balance', V(-2.6, 0.6, 2.2)], ['2 Wall conduction', V(0, -0.35, 2.3)], ['3 Inside-face balance', V(1.8, 0.6, 2.2)], ['4 Room-air balance', V(3.6, 1.6, 0)]];
  steps.forEach(([s, p]) => scene.add(label(s, p)));
  const q = flow(polyCurve([V(-3.2, 1.6, 0), V(3.4, 1.6, 0)]), 50, { size: 0.14, color: 0xff6b35, speed: 0.6, jitter: 0.4 });
  scene.add(q.object);
  const st = { I: 460, to: 36, alpha: 0.7 };
  const out = ui.readout();
  const Y = T => 0.6 + (T - 20) * 0.08;
  const refresh = () => {
    const ho = 17, hi = 8.3, L = 0.2, k = 0.7, ti = 24;
    const tsa = st.to + st.alpha * st.I / ho, U = 1 / (1 / ho + L / k + 1 / hi), qq = U * (tsa - ti), tso = tsa - qq / ho, tsi = ti + qq / hi;
    const P = [V(-3.6, Y(tsa), 2.05), V(-2.6, Y(st.to), 2.05), V(-0.6, Y(tso), 2.05), V(0.6, Y(tsi), 2.05), V(2.8, Y(ti), 2.05)];
    profile.geometry.dispose(); profile.geometry = new THREE.BufferGeometry().setFromPoints([P[1], P[2], P[3], P[4]]);
    const vals = [tsa, st.to, tso, tsi, ti];
    nodes.forEach((n, i) => { n.position.copy(P[i]); n.material.emissive = heatColor((vals[i] - 20) / 40, n.material.emissive); });
    nl.forEach((l, i) => { l.position.copy(P[i]).add(V(0, 0.35, 0)); l.element.textContent = `${['t sa', 't o', 't so', 't si', 't i'][i]} = ${vals[i].toFixed(1)}°C`; });
    const pos = geo.attributes.position, c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) { const u = (pos.getX(i) + 0.6) / 1.2; const T = tso + (tsi - tso) * u; heatColor((T - 20) / 40, c); cols[i * 3] = c.r; cols[i * 3 + 1] = c.g; cols[i * 3 + 2] = c.b; }
    geo.attributes.color.needsUpdate = true;
    q.state.speed = 0.2 + qq / 60;
    out.textContent = `1  t sa = to + αI/ho = ${tsa.toFixed(1)} °C\n2  U = ${U.toFixed(2)} W/m²K\n   q = U(t sa − ti) = ${qq.toFixed(1)} W/m²\n3  t so = ${tso.toFixed(1)} °C\n   t si = ${tsi.toFixed(1)} °C\n4  the same q reaches the room air`;
  };
  ui.slider({ label: 'Solar radiation I', min: 0, max: 1000, step: 10, value: 460, unit: 'W/m²', onChange: v => { st.I = v; refresh(); } });
  ui.slider({ label: 'Outdoor air to', min: 25, max: 48, value: 36, unit: '°C', onChange: v => { st.to = v; refresh(); } });
  ui.slider({ label: 'Absorptivity α', min: 0.2, max: 0.95, step: 0.05, value: 0.7, onChange: v => { st.alpha = v; refresh(); } });
  return { update(dt) { q.update(dt); rays.material.dashOffset -= dt; } };
}
