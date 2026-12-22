// Cuts a strip that follows a line at any width: the road, its edges, its kerbs and its fence are all ribbons.
import * as THREE from '../../vendor/three.module.min.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';

/** `edge(s)` gives [left, right] in metres, or null to leave a gap. `paint(s, k)` gives a colour. */
export function ribbon(line, edge, lift, { from = 0, to = line.length, step = 2, paint = null, stretch = 8, across = 1 } = {}) {
  const at = [], uv = [], colour = [], index = [], count = Math.max(2, Math.ceil((to - from) / step)); let was = false, rows = 0;
  const c = new THREE.Color();
  for (let k = 0; k <= count; k++) {
    const s = from + ((to - from) * k) / count, e = edge(s);
    if (!e) { was = false; continue; }
    for (let a = 0; a <= across; a++) {
      const side = e[0] + ((e[1] - e[0]) * a) / across, p = besideTheLine(line, s, side);
      at.push(p.x, heightAt(p.x, p.z) + (typeof lift === 'function' ? lift(s, a / across) : lift), p.z); uv.push(a / across, s / stretch);
      if (paint) { c.set(paint(s, k)); colour.push(c.r, c.g, c.b); }
    }
    if (was) for (let a = 0; a < across; a++) { const w = across + 1, i = rows * w + a; index.push(i - w, i, i - w + 1, i, i + 1, i - w + 1); }
    was = true; rows++;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  if (paint) g.setAttribute('color', new THREE.Float32BufferAttribute(colour, 3));
  g.setIndex(index); g.computeVertexNormals();
  return g;
}

/** Bands of flat colour need their own corners, so two colours never bleed into each other. */
export function bandedRibbon(line, edge, lift, bands, long, more = {}) {
  const g = ribbon(line, edge, lift, { step: long / 2, ...more, paint: () => '#fff' }).toNonIndexed(), p = g.attributes.uv, colour = new Float32Array(p.count * 3), c = bands.map((b) => new THREE.Color(b)), stretch = more.stretch ?? 8;
  for (let i = 0; i < p.count; i += 3) { const s = ((p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3) * stretch, b = c[Math.floor(s / long) % bands.length]; for (let k = 0; k < 3; k++) colour.set([b.r, b.g, b.b], (i + k) * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(colour, 3)); g.computeVertexNormals();
  return g;
}
