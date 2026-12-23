// Two stacks of dice hold up the finish banner. Five pips on it light for the start.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { ball, box, drum, tileShape, weld } from '../figures/build-from-parts.js';
import { pipSpots } from '../figures/pips.js';
import { gridSlot } from '../race/line-up-on-the-grid.js';
import { solidMesh, matte } from '../look/lacquer-paint.js';
import { ribbon } from './ribbon-along-the-line.js';

function bannerPicture(world) {
  const sheet = document.createElement('canvas'); sheet.width = 1024; sheet.height = 160;
  const c = sheet.getContext('2d'); c.fillStyle = '#ffffff'; c.fillRect(0, 0, 1024, 160); c.fillStyle = '#1d2033';
  for (let x = 0; x < 32; x++) for (let y = 0; y < 5; y++) if ((x + y) % 2) c.fillRect(x * 32, y * 32, 32, 32);
  c.fillStyle = world.banner; c.fillRect(176, 0, 672, 160); c.fillStyle = '#ffffff'; c.font = '900 158px "Passion One"'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('FINISH', 512, 92);
  const t = new THREE.CanvasTexture(sheet); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const dieWithSpots = (n, colour) => [[tileShape(3, 3, 3, 0.5), colour], ...pipSpots(n).flatMap(([x, y]) => [[drum(0.3, 0.3, 0.06, 12), '#ffffff', x * 3, 1.5 + y * 3, -1.52, Math.PI / 2], [drum(0.3, 0.3, 0.06, 12), '#ffffff', x * 3, 1.5 + y * 3, 1.52, Math.PI / 2]])];

export function startAndFinishArch(track, world) {
  const group = new THREE.Group(), p = besideTheLine(track.line, 0), y = heightAt(p.x, p.z), arch = new THREE.Group(), out = HALF_ROAD + 2.6;
  arch.position.set(p.x, y, p.z); arch.rotation.y = p.course;
  for (const side of [-1, 1]) [5, 3, 6].forEach((n, k) => { const die = solidMesh(weld(dieWithSpots(n, k % 2 ? '#23263a' : world.banner)), 0.09); die.position.set(side * out, k * 3 - 0.2, 0); die.rotation.y = (k - 1) * 0.16 * side; arch.add(die); });
  const beam = solidMesh(weld([[box(out * 2 + 3.4, 3.3, 1.1), '#ffffff', 0, 10.4, 0]]), 0.1); arch.add(beam);
  const face = new THREE.MeshBasicMaterial({ map: bannerPicture(world) });
  for (const back of [true, false]) { const plate = new THREE.Mesh(new THREE.PlaneGeometry(out * 2 + 3, 2.95), face); plate.position.set(0, 10.4, back ? -0.57 : 0.57); if (back) plate.rotation.y = Math.PI; arch.add(plate); }
  const lamps = [0, 1, 2, 3, 4].map((i) => { const lamp = new THREE.Mesh(ball(0.62, 16, 12), new THREE.MeshBasicMaterial({ color: '#3a3f58' })), hood = solidMesh(weld([[tileShape(1.7, 1.7, 0.5, 0.3), '#23263a']]), 0.05); hood.position.set((i - 2) * 2.1, 6.75, -0.1); lamp.position.set((i - 2) * 2.1, 7.6, -0.42); const other = lamp.clone(); other.position.z = 0.22; arch.add(hood, lamp, other); return lamp; }); // clones share a bulb, so both sides light together
  group.add(arch);
  const cells = 12, cheques = new THREE.Group();
  for (let row = 0; row < 3; row++) for (let k = 0; k < cells; k++) { const w = (HALF_ROAD * 2) / cells, a = -HALF_ROAD + k * w, g = ribbon(track.line, () => [a, a + w], 0.16, { from: (row - 1.5) * 1.25, to: (row - 0.5) * 1.25, step: 1.25 }); cheques.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: (row + k) % 2 ? '#1d2033' : '#ffffff', side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -16 }))); }
  group.add(cheques);
  const paint = matte({ color: '#ffffff', side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -7, polygonOffsetUnits: -14 });
  for (let i = 1; i <= 12; i++) { const g = gridSlot(i), s = -g.back + 2.6; group.add(new THREE.Mesh(ribbon(track.line, () => [g.side - 1.7, g.side + 1.7], 0.15, { from: s, to: s + 0.3, step: 0.3 }), paint)); for (const e of [-1.7, 1.45]) group.add(new THREE.Mesh(ribbon(track.line, () => [g.side + e, g.side + e + 0.25], 0.15, { from: s - 1.6, to: s, step: 0.8 }), paint)); }
  return { group, light(count, green) { lamps.forEach((l, i) => l.material.color.set(green ? '#28e070' : i < count ? '#ff2d2d' : '#3a3f58')); } };
}
