// Shared helpers for the 3D scenes.
import * as THREE from 'three';

let dotTex = null;
export function dotTexture() {
  if (dotTex) return dotTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.35, 'rgba(255,255,255,0.8)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  dotTex = new THREE.CanvasTexture(c);
  return dotTex;
}

// temperature → colour (cold blue → hot red)
const COLD = new THREE.Color('#38bdf8'), MID = new THREE.Color('#fbbf24'), HOT = new THREE.Color('#ff3b1f');
export function heatColor(u, target = new THREE.Color()) {
  u = Math.min(1, Math.max(0, u));
  return u < 0.5 ? target.copy(COLD).lerp(MID, u * 2) : target.copy(MID).lerp(HOT, (u - 0.5) * 2);
}

export function points(count, { size = 0.12, color = 0xffffff, vertexColors = false, opacity = 1, blending = THREE.AdditiveBlending } = {}) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  if (vertexColors) geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  const mat = new THREE.PointsMaterial({ size, color: vertexColors ? 0xffffff : color, vertexColors, map: dotTexture(), transparent: true, opacity, depthWrite: false, blending });
  const p = new THREE.Points(geo, mat);
  p.frustumCulled = false;
  return p;
}

// Particles flowing along a curve. colorAt(u) optional → THREE.Color.
export function flow(curve, count, { size = 0.12, color = 0x38bdf8, speed = 0.15, jitter = 0.03, colorAt = null, closed = false } = {}) {
  const pts = points(count, { size, color, vertexColors: !!colorAt });
  const pos = pts.geometry.attributes.position, col = pts.geometry.attributes.color;
  const u = Float32Array.from({ length: count }, (_, i) => i / count);
  const off = Float32Array.from({ length: count * 3 }, () => (Math.random() - 0.5) * jitter * 2);
  const v = new THREE.Vector3(), c = new THREE.Color();
  const state = { speed, curve };
  const update = (dt) => {
    const len = state.curve.getLength();
    for (let i = 0; i < count; i++) {
      u[i] += (state.speed * dt) / Math.max(len, 0.001) * 4;
      if (u[i] > 1) u[i] = closed ? u[i] - 1 : 0;
      state.curve.getPointAt(Math.min(u[i], 1), v);
      pos.setXYZ(i, v.x + off[i * 3], v.y + off[i * 3 + 1], v.z + off[i * 3 + 2]);
      if (colorAt) { colorAt(u[i], c); col.setXYZ(i, c.r, c.g, c.b); }
    }
    pos.needsUpdate = true;
    if (col) col.needsUpdate = true;
  };
  update(0);
  return { object: pts, update, state };
}

export function arrow(color = 0xff6b35, length = 1.5, radius = 0.06) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.6 });
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length * 0.72, 12), mat);
  shaft.position.y = length * 0.36;
  const head = new THREE.Mesh(new THREE.ConeGeometry(radius * 2.6, length * 0.28, 16), mat);
  head.position.y = length * 0.86;
  g.add(shaft, head);
  g.userData.mat = mat;
  return g; // points along +Y; rotate as needed
}

export function pipe(curve, radius = 0.08, color = 0x7dd3fc, opacity = 0.35, segments = 80) {
  const mesh = new THREE.Mesh(
    new THREE.TubeGeometry(curve, segments, radius, 14, false),
    new THREE.MeshStandardMaterial({ color, transparent: opacity < 1, opacity, roughness: 0.25, metalness: 0.3, depthWrite: opacity >= 1 })
  );
  return mesh;
}

// Polyline as a curve with getPointAt (uniform by length)
export function polyCurve(pts) {
  const cp = new THREE.CurvePath();
  for (let i = 0; i < pts.length - 1; i++) cp.add(new THREE.LineCurve3(pts[i].clone(), pts[i + 1].clone()));
  return cp;
}

export function sunMesh(radius = 0.8) {
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 32), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: dotTexture(), color: 0xffa62b, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
  glow.scale.setScalar(radius * 6);
  g.add(core, glow);
  const light = new THREE.PointLight(0xffc46b, 30, 40, 1.6);
  g.add(light);
  return g;
}

export function edges(mesh, color = 0x7dd3fc, opacity = 0.6) {
  const l = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  l.position.copy(mesh.position); l.rotation.copy(mesh.rotation); l.scale.copy(mesh.scale);
  return l;
}

export function textCard(lines, { w = 512, h = 288, bg = '#0f1b33', fg = '#e6edf8', accent = '#ff6b35' } = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  g.strokeStyle = accent; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
  g.fillStyle = accent; g.font = 'bold 30px Inter, sans-serif'; g.fillText(lines[0], 28, 58);
  g.fillStyle = fg; g.font = '500 40px "JetBrains Mono", monospace';
  lines.slice(1).forEach((s, i) => g.fillText(s, 28, 130 + i * 62));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function ground(size = 30, color1 = 0x1e3a5f, color2 = 0x10203a) {
  const grid = new THREE.GridHelper(size, size, color1, color2);
  grid.material.transparent = true; grid.material.opacity = 0.5;
  return grid;
}
