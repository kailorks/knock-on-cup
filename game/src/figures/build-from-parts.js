// Welds simple coloured shapes into one solid, and grows an ink outline round it.
import * as THREE from '../../vendor/three.module.min.js';

const spot = new THREE.Object3D(), tint = new THREE.Color();
const METAL = new Set(['#c9d2e3', '#d8b04a', '#e9c46a', '#b8c0cf']), RUBBER = new Set(['#23263a', '#1b1d2a', '#191a24']);
export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const ball = (r, across = 14, down = 10) => new THREE.SphereGeometry(r, across, down);
export const drum = (top, bottom, h, sides = 16) => new THREE.CylinderGeometry(top, bottom, h, sides);
export const disc = (r, sides = 12) => new THREE.CircleGeometry(r, sides);
export const cone = (r, h, sides = 14) => new THREE.ConeGeometry(r, h, sides);
export const ring = (r, thick, round = 18) => new THREE.TorusGeometry(r, thick, 8, round);
export const lathe = (profile, sides = 18) => new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), sides);

/** A five-pointed star, `deep` metres through. */
export function star(out, inn, deep) {
  const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, r = i % 2 ? inn : out; s[i ? 'lineTo' : 'moveTo'](Math.sin(a) * r, Math.cos(a) * r); }
  const g = new THREE.ExtrudeGeometry(s, { depth: deep, bevelEnabled: false }); g.translate(0, 0, -deep / 2); return g;
}

/** A rounded slab: the shape of a domino, standing on its short edge at nought. */
export function tileShape(w, h, d, r = Math.min(w, h) * 0.12, fine = 2) {
  const s = new THREE.Shape(), x = w / 2, b = Math.min(d * 0.16, r * 0.8);
  const X = x - b, y0 = b, y1 = h - b, q = Math.max(0.001, r - b);
  s.moveTo(-X + q, y0); s.lineTo(X - q, y0); s.quadraticCurveTo(X, y0, X, y0 + q); s.lineTo(X, y1 - q); s.quadraticCurveTo(X, y1, X - q, y1); s.lineTo(-X + q, y1); s.quadraticCurveTo(-X, y1, -X, y1 - q); s.lineTo(-X, y0 + q); s.quadraticCurveTo(-X, y0, -X + q, y0);
  const g = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: fine, curveSegments: fine * 2 });
  g.translate(0, 0, -(d - 2 * b) / 2);
  return g;
}

/** Each part: [shape, colour, x, y, z, turnX, turnY, turnZ, scale]. */
export function weld(parts) {
  const at = [], normal = [], colour = [], finish = [];
  for (const [shape, paint, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, scale = 1] of parts) {
    const g = shape.index ? shape.toNonIndexed() : shape.clone();
    spot.position.set(x, y, z); spot.rotation.set(rx, ry, rz); if (Array.isArray(scale)) spot.scale.set(...scale); else spot.scale.setScalar(scale);
    spot.updateMatrix(); g.applyMatrix4(spot.matrix);
    tint.set(paint);
    const p = g.attributes.position.array, n = g.attributes.normal.array;
    for (let i = 0; i < p.length; i++) { at.push(p[i]); normal.push(n[i]); }
    const how = METAL.has(paint) ? 1 : RUBBER.has(paint) ? 2 : 0;
    for (let i = 0; i < p.length / 3; i++) { colour.push(tint.r, tint.g, tint.b); finish.push(how); }
  }
  const solid = new THREE.BufferGeometry();
  solid.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  solid.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  solid.setAttribute('color', new THREE.Float32BufferAttribute(colour, 3)); solid.setAttribute('finish', new THREE.Float32BufferAttribute(finish, 1));
  return solid;
}

/** The same solid, swollen by `ink` metres along smoothed normals and drawn inside out. */
export function inkHull(solid, ink) {
  const p = solid.attributes.position.array, n = solid.attributes.normal.array, sums = new Map(), out = new Float32Array(p.length);
  const name = (i) => `${Math.round(p[i] * 500)},${Math.round(p[i + 1] * 500)},${Math.round(p[i + 2] * 500)}`;
  for (let i = 0; i < p.length; i += 3) { const k = name(i), s = sums.get(k) ?? [0, 0, 0]; s[0] += n[i]; s[1] += n[i + 1]; s[2] += n[i + 2]; sums.set(k, s); }
  for (let i = 0; i < p.length; i += 3) { const s = sums.get(name(i)), m = Math.hypot(...s) || 1; for (let j = 0; j < 3; j++) out[i + j] = p[i + j] + (s[j] / m) * ink; }
  const hull = new THREE.BufferGeometry();
  hull.setAttribute('position', new THREE.BufferAttribute(out, 3));
  return hull;
}
