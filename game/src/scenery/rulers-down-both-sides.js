// Wooden rulers stood on edge mark where the board stops. They leave gaps where the shortcuts leave and rejoin,
// except that the wall of tiles across the hidden one is painted to look like more ruler.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, SHORTCUT_HALF, VERGE } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { whereOnTheLine } from '../tracks/where-on-the-line.js';
import { matte } from '../look/lacquer-paint.js';
import { aStretchAtATime } from './a-stretch-at-a-time.js';
import { printOnCanvas } from './print-on-canvas.js';

const LONG = 3.4, TALL = 1.15;
function ticks(c, w, h) {
  c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(120,70,20,.16)'; for (let i = 0; i < 9; i++) c.fillRect(0, (i * 53) % h, w, 3); c.fillStyle = '#1d2033';
  for (let i = 0; i < 20; i++) c.fillRect((i / 20) * w + 3, 0, i % 10 ? 5 : 9, h * (i % 10 ? (i % 5 ? 0.26 : 0.4) : 0.55)); c.font = `900 ${h * 0.42}px "Passion One"`; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillText('7', 18, h * 0.93); c.fillText('8', w / 2 + 18, h * 0.93);
}
export function rulersDownBothSides(track, world) {
  const places = [], { line } = track, count = Math.round(line.length / LONG);
  const inCut = (x, z) => track.shortcuts.some((c) => whereOnTheLine(c.line, x, z).away < SHORTCUT_HALF + 1.6), nearSlab = (s, side) => track.runs.some((r) => r.side === side && !r.opens && Math.abs(r.land - s) < 6);
  for (let i = 0; i < count; i++) for (const side of [-1, 1]) { const s = i * LONG, p = besideTheLine(line, s, side * (HALF_ROAD + VERGE + 0.2)); if (!inCut(p.x, p.z) && !nearSlab(s, side)) places.push({ ...p, i }); }
  for (const cut of track.shortcuts) for (let s = 0; s < cut.line.length; s += LONG) for (const side of [-1, 1]) { const p = besideTheLine(cut.line, s, side * (SHORTCUT_HALF + 1.1)); if (Math.abs(whereOnTheLine(line, p.x, p.z).side) > HALF_ROAD + VERGE + 0.6) places.push({ ...p, i: Math.round(s / LONG) }); }
  const { print } = printOnCanvas(512, 160, ticks), shape = new THREE.BoxGeometry(LONG - 0.06, TALL, 0.3); shape.rotateY(Math.PI / 2); shape.translate(0, TALL / 2, 0);
  const paints = world.fence.map((f) => new THREE.Color(f));
  return aStretchAtATime(shape, places, (p, m) => { m.position.set(p.x, heightAt(p.x, p.z), p.z); m.rotation.set(0, p.course, 0); return paints[Math.floor(p.i / 3) % 2]; }, { paint: matte({ map: print, roughness: 0.5 }) });
}
