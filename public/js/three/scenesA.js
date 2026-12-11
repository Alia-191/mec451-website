// 3D scenes, part A: hero, heat transfer, building envelope, sound,
// parabolic trough and the solved-examples formula orbit.
import { trScene } from '../i18n.js';
import * as THREE from 'three';
import { points, flow, arrow, pipe, polyCurve, sunMesh, edges, heatColor, textCard, ground } from './helpers.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const SIGMA = 5.67e-8;

// ------------------------------------------------------------------ hero
export function hero({ scene, camera, controls, label }) {
  camera.position.set(12, 8, 14);
  controls.target.set(0, 3, 0);
  scene.add(ground(40));

  const b = new THREE.Group(); scene.add(b);
  const glass = new THREE.MeshStandardMaterial({ color: 0x6aa8ff, transparent: true, opacity: 0.16, roughness: 0.1, metalness: 0.2, depthWrite: false });
  for (let i = 0; i < 4; i++) {
    const f = new THREE.Mesh(new THREE.BoxGeometry(6, 1.4, 4), glass);
    f.position.y = 0.7 + i * 1.4;
    b.add(f, edges(f, 0x7dd3fc, 0.55));
    const slab = new THREE.Mesh(new THREE.BoxGeometry(6.1, 0.08, 4.1), new THREE.MeshStandardMaterial({ color: 0x1e3a5f }));
    slab.position.y = i * 1.4; b.add(slab);
  }
  const roof = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.12, 4.2), new THREE.MeshStandardMaterial({ color: 0x24446e }));
  roof.position.y = 5.65; b.add(roof);

  // solar collector + tank on the roof
  const col = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.1, 1.5), new THREE.MeshStandardMaterial({ color: 0x0b2a6b, metalness: 0.6, roughness: 0.25, emissive: 0x0a1f55, emissiveIntensity: 0.4 }));
  col.position.set(-1.2, 6.3, 0.6); col.rotation.x = -0.6; b.add(col);
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 1.8, 24), new THREE.MeshStandardMaterial({ color: 0xd9e2f1, metalness: 0.7, roughness: 0.3 }));
  tank.rotation.z = Math.PI / 2; tank.position.set(-1.2, 7.1, -0.5); b.add(tank);
  const ac = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.7, 1), new THREE.MeshStandardMaterial({ color: 0x9fb3cc, metalness: 0.5 }));
  ac.position.set(1.8, 6.05, 0.6); b.add(ac);
  const fan = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.05, 6), new THREE.MeshStandardMaterial({ color: 0x334155 }));
  fan.position.set(1.8, 6.42, 0.6); b.add(fan);

  // water riser
  const riserCurve = polyCurve([V(4.5, 0.05, 2.8), V(3.2, 0.05, 2.2), V(3.2, 6.0, 2.2), V(-1.2, 6.0, -0.5)]);
  b.add(pipe(riserCurve, 0.08, 0x38bdf8, 0.5));
  const water = flow(riserCurve, 90, { size: 0.16, color: 0x38bdf8, speed: 0.9 }); b.add(water.object);

  const sun = sunMesh(0.9); sun.position.set(-9, 11, -6); scene.add(sun);
  const rays = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([sun.position, col.position, sun.position, V(-3, 3, 2), sun.position, V(-3, 1.2, -1)]),
    new THREE.LineDashedMaterial({ color: 0xffd166, dashSize: 0.4, gapSize: 0.3, transparent: true, opacity: 0.8 }));
  rays.computeLineDistances(); scene.add(rays);

  // heat leaving the envelope + cool air inside
  const heat = points(160, { size: 0.18, color: 0xff6b35 });
  const hp = heat.geometry.attributes.position;
  const seeds = Array.from({ length: 160 }, () => ({ y: Math.random() * 5.5, z: (Math.random() - 0.5) * 4, life: Math.random() }));
  scene.add(heat);
  const cool = points(140, { size: 0.14, color: 0x7dd3fc });
  const cp = cool.geometry.attributes.position;
  const cs = Array.from({ length: 140 }, (_, i) => ({ a: Math.random() * 6.28, r: 0.6 + Math.random() * 1.6, f: i % 4 }));
  scene.add(cool);

  b.add(label('Solar collector', V(-1.2, 7.0, 1.4)), label('Storage tank', V(-1.2, 7.7, -0.5)), label('Riser (water supply)', V(3.4, 3, 2.4), 'cold'), label('HVAC unit', V(1.8, 6.9, 0.6)), label('Heat loss through envelope', V(-3.9, 2.4, 0), 'hot'));

  return {
    update(dt, t) {
      water.update(dt);
      fan.rotation.y += dt * 8;
      rays.material.dashOffset -= dt * 1.5;
      seeds.forEach((s, i) => {
        s.life += dt * 0.35; if (s.life > 1) { s.life = 0; s.y = Math.random() * 5.5; s.z = (Math.random() - 0.5) * 4; }
        hp.setXYZ(i, -3.05 - s.life * 2.5, s.y + Math.sin(t * 2 + i) * 0.05 + s.life * 0.6, s.z);
      });
      hp.needsUpdate = true;
      cs.forEach((s, i) => { s.a += dt * (0.6 + s.f * 0.1); cp.setXYZ(i, Math.cos(s.a) * s.r * 1.4, 0.7 + s.f * 1.4 + Math.sin(s.a * 2) * 0.25, Math.sin(s.a) * s.r * 0.9); });
      cp.needsUpdate = true;
    }
  };
}

// -------------------------------------------------------- heat transfer
export function heatTransfer({ scene, camera, controls, ui, label }) {
  camera.position.set(1.6, 4.5, 13); controls.target.set(1.6, 1.4, 0);
  scene.add(ground(30));

  // Conduction: wall with temperature gradient
  const cond = new THREE.Group(); cond.position.x = -6; scene.add(cond);
  const wallGeo = new THREE.BoxGeometry(1.2, 3, 3, 24, 1, 1);
  const wallCol = new Float32Array(wallGeo.attributes.position.count * 3);
  wallGeo.setAttribute('color', new THREE.BufferAttribute(wallCol, 3));
  const wall = new THREE.Mesh(wallGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }));
  wall.position.y = 1.5; cond.add(wall);
  const hotPlate = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.2, 3.2), new THREE.MeshStandardMaterial({ color: 0xff3b1f, emissive: 0xff3b1f, emissiveIntensity: 0.8 }));
  hotPlate.position.set(-0.66, 1.5, 0); cond.add(hotPlate);
  const condP = points(220, { size: 0.12, color: 0xffb347 });
  const cpp = condP.geometry.attributes.position;
  const cseed = Array.from({ length: 220 }, () => ({ x: Math.random(), y: Math.random() * 2.8 + 0.1, z: (Math.random() - 0.5) * 2.8 }));
  cond.add(condP);
  const lblT1 = label('T₁', V(-0.9, 3.4, 0), 'hot'), lblT2 = label('T₂', V(0.9, 3.4, 0), 'cold');
  cond.add(lblT1, lblT2, label('Conduction · Fourier', V(0, -0.4, 1.8), 'plain'));

  // Convection: hot plate with rising air
  const conv = new THREE.Group(); scene.add(conv);
  const plate = new THREE.Mesh(new THREE.BoxGeometry(3, 0.15, 2.4), new THREE.MeshStandardMaterial({ color: 0xff5a2a, emissive: 0xff3b1f, emissiveIntensity: 0.7 }));
  plate.position.y = 0.1; conv.add(plate);
  const convP = points(260, { size: 0.13, vertexColors: true });
  const vp = convP.geometry.attributes.position, vc = convP.geometry.attributes.color;
  const vseed = Array.from({ length: 260 }, () => ({ s: Math.random(), x: (Math.random() - 0.5) * 3, z: (Math.random() - 0.5) * 2.2, k: Math.random() }));
  conv.add(convP);
  const fanArrow = arrow(0x7dd3fc, 1.2); fanArrow.rotation.z = -Math.PI / 2; fanArrow.position.set(-2.4, 0.8, 0); conv.add(fanArrow);
  conv.add(label('Convection · Newton', V(0, -0.4, 1.8), 'plain'));

  // Radiation: sun emitting rings toward a plate
  const rad = new THREE.Group(); rad.position.x = 6; scene.add(rad);
  const s = sunMesh(0.55); s.position.set(-1.2, 2, 0); rad.add(s);
  const target = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.4, 2.4), new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.9 }));
  target.position.set(1.8, 1.6, 0); rad.add(target);
  const rings = Array.from({ length: 6 }, (_, i) => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.025, 8, 48), new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true }));
    r.rotation.y = Math.PI / 2; r.userData.p = i / 6; rad.add(r); return r;
  });
  rad.add(label('Radiation · Stefan-Boltzmann', V(0, -0.4, 1.8), 'plain'), label('no medium needed', V(0.2, 3.6, 0), 'plain'));

  // controls
  const st = { k: 0.72, L: 0.25, dT: 20, forced: false, h: 10, Ts: 327 };
  const out = ui.readout();
  const refresh = () => {
    const q = st.k * st.dT / st.L;
    const qc = st.h * (st.forced ? 5 : 1) * 65;
    const T = st.Ts + 273;
    out.textContent = `Conduction: q = kΔT/L\n  = ${q.toFixed(1)} W/m²\nConvection (${st.forced ? 'forced, h = 50' : 'natural, h = 10'}):\n  q = h(90 − 25) = ${qc.toFixed(0)} W/m²\nRadiation (ε = 0.85):\n  q = εσT⁴ = ${(0.85 * SIGMA * T ** 4 / 1000).toFixed(2)} kW/m²`;
    st.q = q;
    const pos = wallGeo.attributes.position, c = new THREE.Color();
    const g = Math.min(1, st.dT / 40), hotU = 0.3 + 0.7 * g, coldU = 0.3 * (1 - g);
    for (let i = 0; i < pos.count; i++) { const u = (pos.getX(i) + 0.6) / 1.2; heatColor(hotU + (coldU - hotU) * u, c); wallCol[i * 3] = c.r; wallCol[i * 3 + 1] = c.g; wallCol[i * 3 + 2] = c.b; }
    wallGeo.attributes.color.needsUpdate = true;
    wall.scale.x = 0.4 + st.L * 2.4;
    hotPlate.position.x = -0.6 * wall.scale.x - 0.06;
    lblT1.position.x = -0.6 * wall.scale.x - 0.3; lblT2.position.x = 0.6 * wall.scale.x + 0.3;
    lblT1.element.textContent = `T₁ = ${20 + st.dT}°C`; lblT2.element.textContent = 'T₂ = 20°C';
    fanArrow.visible = st.forced;
  };
  ui.select({ label: 'Wall material (k, W/m·K)', value: '0.72', options: [
    { value: '401', label: 'Copper · 401' }, { value: '237', label: 'Aluminum · 237' }, { value: '0.72', label: 'Brick · 0.72' },
    { value: '0.12', label: 'Wood · 0.12' }, { value: '0.04', label: 'Fiberglass · 0.04' }], onChange: v => { st.k = Number(v); refresh(); } });
  ui.slider({ label: 'Thickness L', min: 0.05, max: 0.5, step: 0.01, value: 0.25, unit: 'm', onChange: v => { st.L = v; refresh(); } });
  ui.slider({ label: 'ΔT across wall', min: 0, max: 60, value: 20, unit: 'K', onChange: v => { st.dT = v; refresh(); } });
  ui.toggle({ label: 'Forced convection (fan)', value: false, onChange: v => { st.forced = v; refresh(); } });
  ui.slider({ label: 'Radiating surface Ts', min: 30, max: 1200, step: 10, value: 327, unit: '°C', onChange: v => { st.Ts = v; refresh(); } });

  const c = new THREE.Color();
  return {
    update(dt, t) {
      const sp = st.dT === 0 ? 0 : Math.min(2.5, 0.15 + Math.log10(1 + st.q) * 0.45);
      const half = 0.6 * wall.scale.x;
      cseed.forEach((p, i) => { p.x += dt * sp * 0.4; if (p.x > 1) p.x = 0; cpp.setXYZ(i, -half + p.x * 2 * half + Math.sin(t * 20 + i) * 0.03, p.y + Math.cos(t * 17 + i) * 0.03, p.z); });
      cpp.needsUpdate = true;
      const f = st.forced;
      vseed.forEach((p, i) => {
        p.s += dt * (f ? 0.9 : 0.35); if (p.s > 1) { p.s = 0; p.x = f ? -1.8 : (Math.random() - 0.5) * 3; }
        const y = 0.25 + (f ? 0.3 + p.k * 0.9 : p.s * 3.2);
        const x = f ? p.x + p.s * 4 : p.x * (1 - p.s * 0.6) + Math.sin(t * 2 + p.k * 6) * 0.15 * p.s;
        vp.setXYZ(i, x, y, p.z);
        heatColor(1 - p.s, c); vc.setXYZ(i, c.r, c.g, c.b);
      });
      vp.needsUpdate = true; vc.needsUpdate = true;
      const rs = 0.2 + Math.min(1.5, (st.Ts + 273) / 900);
      rings.forEach(r => {
        r.userData.p = (r.userData.p + dt * rs * 0.35) % 1;
        const p = r.userData.p;
        r.position.set(-1.2 + p * 2.9, 2 - p * 0.4, 0);
        r.scale.setScalar(0.4 + p * 2.2);
        r.material.opacity = 1 - p;
      });
      target.material.emissive = heatColor(Math.min(1, (st.Ts + 273) / 1500), target.material.emissive);
      target.material.emissiveIntensity = 0.4;
    }
  };
}

// ----------------------------------------------------- building envelope
export function envelope({ scene, camera, controls, ui, label }) {
  camera.position.set(6.5, 5, 9.5); controls.target.set(-0.5, 1.8, -1);
  scene.add(ground(30));

  // house in the back
  const house = new THREE.Group(); house.position.set(-4.2, 0, -3.2); house.rotation.y = 0.35; scene.add(house);
  const body = new THREE.Mesh(new THREE.BoxGeometry(5, 3, 4), new THREE.MeshStandardMaterial({ color: 0xdc6b2f, roughness: 0.8 }));
  body.position.y = 1.5; house.add(body);
  const roofGeo = new THREE.CylinderGeometry(0.01, 3.6, 1.8, 4, 1); roofGeo.rotateY(Math.PI / 4);
  const roof = new THREE.Mesh(roofGeo, new THREE.MeshStandardMaterial({ color: 0x334155 })); roof.scale.set(1, 1, 0.8); roof.position.y = 3.9; house.add(roof);
  const win = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1, 0.1), new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 0.4, transparent: true, opacity: 0.8 }));
  win.position.set(0, 1.7, 2.02); house.add(win);
  house.add(label('Building envelope', V(0, 5.2, 0)));

  // exploded wall section in front
  const sec = new THREE.Group(); sec.position.set(1.5, 0, 1); scene.add(sec);
  const H = 3.2, D = 2.4, S = 4; // scale 4 units per metre of thickness
  const layerMats = {
    brick: new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.95 }),
    ins: new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 1, emissive: 0x6b4f00, emissiveIntensity: 0.25 }),
    gyp: new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.8 })
  };
  const brick = new THREE.Mesh(new THREE.BoxGeometry(0.25 * S, H, D), layerMats.brick);
  const ins = new THREE.Mesh(new THREE.BoxGeometry(1, H, D), layerMats.ins);
  const gyp = new THREE.Mesh(new THREE.BoxGeometry(0.013 * S * 3, H, D), layerMats.gyp);
  [brick, ins, gyp].forEach(m => { m.position.y = H / 2; m.castShadow = true; sec.add(m); });
  const lIns = label('Insulation', V(0, H + 0.35, 0));
  const lBrick = label('Brick 250 mm', V(0, H + 0.35, 0));
  const lGyp = label('Gypsum (inside)', V(0, H + 0.35, 0));
  sec.add(label('Outside air', V(-2.6, 2.6, 0), 'cold'), label('Room air', V(2.8, 2.6, 0), 'hot'), lBrick, lIns, lGyp);

  // heat arrows inside → outside
  const arrows = Array.from({ length: 6 }, (_, i) => {
    const a = arrow(0xff6b35, 1.4, 0.05); a.rotation.z = Math.PI / 2; a.position.set(2.6, 0.6 + (i % 3) * 1.0, -0.7 + Math.floor(i / 3) * 1.4); sec.add(a); return a;
  });
  const winArrow = arrow(0xff6b35, 1.4, 0.07); winArrow.rotation.x = Math.PI / 2; winArrow.position.set(0, 1.7, 2.1); house.add(winArrow);

  const st = { Lins: 0.06, dT: 25, U: 5.9 };
  const out = ui.readout();
  const refresh = () => {
    const hi = 8, ho = 25;
    const R = 1 / hi + 0.25 / 0.72 + st.Lins / 0.04 + 0.013 / 0.17 + 1 / ho;
    const U = 1 / R, q = U * st.dT, qw = st.U * st.dT;
    const insW = Math.max(0.001, st.Lins * S);
    ins.visible = st.Lins > 0.001; ins.scale.x = insW;
    const total = 0.25 * S + insW + gyp.geometry.parameters.width;
    let x = -total / 2;
    brick.position.x = x + 0.5; x += 1;
    ins.position.x = x + insW / 2; x += insW;
    gyp.position.x = x + gyp.geometry.parameters.width / 2;
    lBrick.position.x = brick.position.x; lIns.position.x = ins.position.x; lGyp.position.x = gyp.position.x; lGyp.position.y = H + 1.15;
    lIns.element.textContent = st.Lins > 0.001 ? `${trScene('Insulation')} ${Math.round(st.Lins * 1000)} mm` : trScene('No insulation');
    lIns.position.y = H + 0.75;
    const scale = Math.min(2.2, 0.35 + q / 25);
    arrows.forEach(a => { a.scale.set(1, scale, 1); a.position.x = total / 2 + 0.2 - 0.0; a.userData.mat.emissiveIntensity = 0.3 + Math.min(1, q / 40); });
    winArrow.scale.set(1, Math.min(2.5, 0.3 + qw / 60), 1);
    out.textContent = `Wall layers: h₁ | gypsum | insulation | brick | h₂\nR total = ${R.toFixed(3)} m²K/W\nU wall = ${U.toFixed(3)} W/m²K\nq wall = UΔT = ${q.toFixed(1)} W/m²\n\nWindow U = ${st.U} W/m²K\nq window = ${qw.toFixed(0)} W/m²`;
  };
  ui.slider({ label: 'Insulation thickness (k = 0.04)', min: 0, max: 0.15, step: 0.005, value: 0.06, unit: 'm', onChange: v => { st.Lins = v; refresh(); } });
  ui.slider({ label: 'Inside − outside ΔT', min: 0, max: 40, value: 25, unit: 'K', onChange: v => { st.dT = v; refresh(); } });
  ui.select({ label: 'Window glazing', value: '5.9', options: [
    { value: '5.9', label: 'Single pane · U 5.9' }, { value: '2.8', label: 'Insulated double (typical) · U 2.8' }, { value: '1.6', label: 'Low-E double · U 1.6' }], onChange: v => {
      st.U = Number(v); win.material.color.set(st.U > 5 ? 0x7dd3fc : st.U > 2 ? 0x5eead4 : 0xa78bfa); refresh(); } });

  return {
    update(dt, t) {
      arrows.forEach((a, i) => { a.position.x += Math.sin(t * 3 + i) * 0.002; });
      winArrow.position.z = 2.1 + (Math.sin(t * 3) + 1) * 0.08;
    }
  };
}

// ------------------------------------------------------------- sound
export function soundWave({ scene, camera, controls, ui, label }) {
  camera.position.set(0, 9, 12); controls.target.set(0, 0, 0);
  const N = 150, SIZE = 16;
  const geo = new THREE.PlaneGeometry(SIZE, SIZE, N, N); geo.rotateX(-Math.PI / 2);
  const col = new Float32Array(geo.attributes.position.count * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const surf = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.1, side: THREE.DoubleSide, flatShading: false }));
  scene.add(surf);

  const speaker = new THREE.Group(); speaker.position.set(-5, 0.6, 0); scene.add(speaker);
  speaker.add(new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.2, 0.9), new THREE.MeshStandardMaterial({ color: 0x1f2937 })));
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.3, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0xa855f7, side: THREE.DoubleSide }));
  cone.rotation.z = -Math.PI / 2; cone.position.x = 0.5; speaker.add(cone);
  speaker.add(label('Noise source', V(0, 1.2, 0)));
  const anti = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 24), new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 0.5 }));
  anti.position.set(-4.2, 0.6, 0); scene.add(anti);
  const antiLbl = label('ANC speaker (antinoise)', V(-4.2, 1.3, 0)); scene.add(antiLbl);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 2.5, SIZE), new THREE.MeshStandardMaterial({ color: 0x64748b, transparent: true, opacity: 0.7 }));
  wall.position.set(5, 1, 0); scene.add(wall);
  const wallLbl = label('Reflecting wall', V(5, 2.6, 0)); scene.add(wallLbl);

  const st = { f: 1000, T: 25, anc: false, wall: false };
  const out = ui.readout();
  const refresh = () => {
    const c = 20 * Math.sqrt(273 + st.T), lam = c / st.f;
    const band = st.f < 20 ? 'Infrasound' : st.f > 20000 ? 'Ultrasound' : (st.f >= 600 && st.f <= 4000 ? 'Audible · speech range' : 'Audible');
    out.textContent = `c = 20√(273+T) = ${c.toFixed(1)} m/s\nλ = c/f = ${lam.toFixed(3)} m\n${band}\n${st.anc ? 'ANC on: destructive interference' : ''}${st.wall ? '\nWall on: reflected wave adds' : ''}`;
    anti.visible = antiLbl.visible = st.anc; wall.visible = wallLbl.visible = st.wall;
    st.k = (2 * Math.PI) / (1.6 * Math.pow(1000 / st.f, 0.6)); // visual wavelength
  };
  ui.slider({ label: 'Frequency f', min: 100, max: 4000, step: 50, value: 1000, unit: 'Hz', onChange: v => { st.f = v; refresh(); } });
  ui.slider({ label: 'Air temperature', min: -10, max: 45, value: 25, unit: '°C', onChange: v => { st.T = v; refresh(); } });
  ui.toggle({ label: 'Active noise control (ANC)', value: false, onChange: v => { st.anc = v; refresh(); } });
  ui.toggle({ label: 'Reflecting wall', value: false, onChange: v => { st.wall = v; refresh(); } });

  const pos = geo.attributes.position, c = new THREE.Color(), lo = new THREE.Color('#1e1b4b'), hi = new THREE.Color('#c084fc'), hi2 = new THREE.Color('#38bdf8');
  const src = (x, z, sx, sz, k, w, t, phase = 0) => { const r = Math.hypot(x - sx, z - sz) + 0.3; return Math.sin(k * r - w * t + phase) / Math.sqrt(r); };
  return {
    update(dt, t) {
      const k = st.k, w = 5;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), z = pos.getZ(i);
        let y = 0;
        if (!st.wall || x < 5) {
          y = src(x, z, -5, 0, k, w, t);
          if (st.anc) y += src(x, z, -4.2, 0, k, w, t, Math.PI + k * 0.8);
          if (st.wall) y += 0.8 * src(x, z, 15, 0, k, w, t);
        }
        y *= 0.9;
        pos.setY(i, y);
        const u = Math.min(1, Math.abs(y) * 1.4);
        c.copy(lo).lerp(y > 0 ? hi : hi2, u);
        col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
      }
      pos.needsUpdate = true; geo.attributes.color.needsUpdate = true; geo.computeVertexNormals();
      cone.scale.x = 1 + Math.sin(t * 20) * 0.15;
    }
  };
}

// ------------------------------------------------- parabolic trough (PTC)
export function parabolicTrough({ scene, camera, controls, ui, label }) {
  camera.position.set(3.5, 4, 10.5); controls.target.set(0, 1.5, 0);
  scene.add(ground(30));
  const F = 1.2, W = 2.6, LEN = 8;
  const pivot = new THREE.Group(); pivot.position.y = 0.4 + F; scene.add(pivot);
  // mirror surface y = x²/(4F) - F (in pivot frame, focus at origin)
  const nx = 40, nz = 2;
  const verts = [], idx = [];
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) {
    const x = -W + (2 * W * i) / nx; verts.push(x, x * x / (4 * F) - F, -LEN / 2 + (LEN * j) / nz);
  }
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const a = i * (nz + 1) + j, b = (i + 1) * (nz + 1) + j;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); mg.setIndex(idx); mg.computeVertexNormals();
  const mirror = new THREE.Mesh(mg, new THREE.MeshStandardMaterial({ color: 0xdbeafe, metalness: 1, roughness: 0.12, side: THREE.DoubleSide, envMapIntensity: 1 }));
  pivot.add(mirror);
  const receiver = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, LEN + 0.6, 20), new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0xff4d00, emissiveIntensity: 0.2, metalness: 0.6 }));
  receiver.rotation.x = Math.PI / 2; scene.add(receiver); receiver.position.y = pivot.position.y;
  const glassTube = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, LEN + 0.4, 20, 1, true), new THREE.MeshStandardMaterial({ color: 0xbfdbfe, transparent: true, opacity: 0.18, depthWrite: false }));
  glassTube.rotation.x = Math.PI / 2; glassTube.position.y = pivot.position.y; scene.add(glassTube);
  [-LEN / 2, LEN / 2].forEach(z => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.2, pivot.position.y, 0.2), new THREE.MeshStandardMaterial({ color: 0x475569 })); p.position.set(0, pivot.position.y / 2, z); scene.add(p); });
  const sun = sunMesh(0.6); scene.add(sun);
  scene.add(label('Receiver tube (HTF: oil / molten salt)', V(0, pivot.position.y + 0.5, LEN / 2 + 0.5), 'hot'), label('Parabolic mirror', V(W, 0.6, -LEN / 2)));

  const NR = 14;
  const rayGeo = new THREE.BufferGeometry(); rayGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NR * 2 * 2 * 3), 3));
  const rays = new THREE.LineSegments(rayGeo, new THREE.LineBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.9 }));
  scene.add(rays);

  const st = { sun: 20, track: true, D: 70 };
  const out = ui.readout();
  const refresh = () => {
    const Wap = 5.77; const CR = Wap / (Math.PI * st.D / 1000);
    st.CR = CR;
    out.textContent = `Aperture width ≈ 5.77 m\nReceiver D = ${st.D} mm\nCR = Aa / Ar = ${CR.toFixed(1)}\nTracking: ${st.track ? 'ON (rays hit the receiver)' : 'OFF (rays miss)'}\nPTC range: 50–400 °C`;
  };
  ui.slider({ label: 'Sun angle from zenith', min: -60, max: 60, value: 20, unit: '°', onChange: v => { st.sun = v; refresh(); } });
  ui.toggle({ label: 'Single-axis sun tracking', value: true, onChange: v => { st.track = v; refresh(); } });
  ui.slider({ label: 'Receiver diameter', min: 40, max: 150, step: 5, value: 70, unit: 'mm', onChange: v => { st.D = v; refresh(); } });

  const P = new THREE.Vector3(), n = new THREE.Vector3(), d = new THREE.Vector3(), r = new THREE.Vector3(), m = new THREE.Matrix4();
  return {
    update(dt, t) {
      const a = THREE.MathUtils.degToRad(st.sun + Math.sin(t * 0.4) * 2);
      d.set(Math.sin(a), -Math.cos(a), 0).normalize(); // incoming direction
      sun.position.set(-d.x * 9, -d.y * 9 + pivot.position.y, 0);
      pivot.rotation.z = st.track ? a : 0;
      pivot.updateMatrixWorld(); m.extractRotation(pivot.matrixWorld);
      const arr = rayGeo.attributes.position.array; let k = 0, hits = 0;
      for (let i = 0; i < NR; i++) {
        const x = -W * 0.95 + (1.9 * W * i) / (NR - 1);
        const z = (i % 2 ? 1 : -1) * 1.5;
        P.set(x, x * x / (4 * F) - F, z).applyMatrix4(pivot.matrixWorld);
        n.set(-x / (2 * F), 1, 0).normalize().applyMatrix4(m);
        const start = P.clone().addScaledVector(d, -8);
        r.copy(d).addScaledVector(n, -2 * d.dot(n));
        // distance from receiver axis (line x=0,y=py)
        const toAxis = new THREE.Vector3(0 - P.x, pivot.position.y - P.y, 0);
        const tc = toAxis.dot(r); const closest = P.clone().addScaledVector(r, Math.max(0, tc));
        const miss = Math.hypot(closest.x, closest.y - pivot.position.y);
        const hit = miss < 0.2; if (hit) hits++;
        const end = hit ? closest : P.clone().addScaledVector(r, 4);
        arr.set([start.x, start.y, start.z, P.x, P.y, P.z, P.x, P.y, P.z, end.x, end.y, end.z], k); k += 12;
      }
      rayGeo.attributes.position.needsUpdate = true;
      const frac = hits / NR;
      receiver.material.emissiveIntensity = 0.1 + frac * Math.min(3, (st.CR || 26) / 12) * (0.9 + Math.sin(t * 6) * 0.1);
    }
  };
}

// ----------------------------------------------- solved examples orbit
export function formulaOrbit({ scene, camera, controls }) {
  camera.position.set(0, 3, 13); controls.target.set(0, 0.5, 0); controls.autoRotate = true;
  const cards = [
    ['Sensible heat', 'Q = m·C·ΔT'], ['Fourier', 'Q = kAΔT/L'], ['Newton cooling', 'Q = hA(Ts−T∞)'],
    ['Radiation', 'Q = εσA(T⁴−T⁴∞)'], ['Resistance', 'R = L/(kA)'], ['Overall', 'Q = UAΔT'],
    ['Hydrostatic', 'P = ρgh'], ['Continuity', 'Q = A·v'], ['Storage', 'Qs = ms·cp·ΔT'],
    ['Thermosyphon', 'Δp = Δρ·g·H'], ['Concentration', 'CR = Aa/Ar'], ['Heat exchanger', 'Q = ṁcΔT']
  ];
  const colors = ['#ff6b35', '#f59e0b', '#38bdf8', '#a855f7', '#22c55e', '#14b8a6'];
  const ring = new THREE.Group(); scene.add(ring);
  cards.forEach((c, i) => {
    const tex = textCard([c[0], c[1]], { accent: colors[i % colors.length] });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.69), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide, transparent: true }));
    const a = (i / cards.length) * Math.PI * 2;
    m.position.set(Math.cos(a) * 5.5, Math.sin(i * 1.7) * 0.8, Math.sin(a) * 5.5);
    m.lookAt(0, m.position.y, 0); m.rotateY(Math.PI);
    ring.add(m);
  });
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.3, 1), new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x14532d, flatShading: true, metalness: 0.3, roughness: 0.4 }));
  scene.add(core);
  const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, 1), new THREE.MeshBasicMaterial({ color: 0x86efac, wireframe: true, transparent: true, opacity: 0.3 }));
  scene.add(wire);
  const dust = points(300, { size: 0.06, color: 0x9ae6b4 });
  const dp = dust.geometry.attributes.position;
  for (let i = 0; i < 300; i++) dp.setXYZ(i, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 20);
  scene.add(dust);
  return {
    update(dt, t) {
      core.rotation.y += dt * 0.5; core.rotation.x += dt * 0.2; wire.rotation.y -= dt * 0.3;
      ring.children.forEach((m, i) => { m.position.y = Math.sin(t + i * 1.7) * 0.6; });
    }
  };
}
