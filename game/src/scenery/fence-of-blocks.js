// A low fence of painted blocks marks where the board stops. It leaves gaps where the shortcuts leave and rejoin,
// except that the wall of tiles across the hidden one is painted to look like more fence.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, SHORTCUT_HALF, VERGE } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { whereOnTheLine } from '../tracks/where-on-the-line.js';
import { box, weld } from '../figures/build-from-parts.js';
import { inkedCrowd, toon } from '../view/toon-paint.js';

export function fenceOfBlocks(track, world) {
  const long = 3.4, places = [], { line } = track, count = Math.round(line.length / long);
  const inCut = (x, z) => track.shortcuts.some((c) => whereOnTheLine(c.line, x, z).away < SHORTCUT_HALF + 1.6);
  const nearSlab = (s, side) => track.runs.some((r) => r.side === side && !r.opens && Math.abs(r.land - s) < 5.6);
  for (let i = 0; i < count; i++) for (const side of [-1, 1]) { const s = i * long, p = besideTheLine(line, s, side * (HALF_ROAD + VERGE + 0.25)); if (!inCut(p.x, p.z) && !nearSlab(s, side)) places.push({ ...p, i }); }
  for (const cut of track.shortcuts) for (let s = 0; s < cut.line.length; s += long) for (const side of [-1, 1]) { const p = besideTheLine(cut.line, s, side * (SHORTCUT_HALF + 1.1)); if (Math.abs(whereOnTheLine(line, p.x, p.z).side) > HALF_ROAD + VERGE + 0.6) places.push({ ...p, i: Math.round(s / long) }); }
  const crowd = inkedCrowd(weld([[box(0.55, 0.95, long - 0.12), '#ffffff', 0, 0.48, 0]]), places.length, 0.045, toon({ vertexColors: true })), m = new THREE.Object3D(), c = world.fence.map((f) => new THREE.Color(f));
  places.forEach((p, i) => { m.position.set(p.x, heightAt(p.x, p.z), p.z); m.rotation.set(0, p.course, 0); m.updateMatrix(); crowd.put(i, m.matrix); crowd.paint(i, c[Math.floor(p.i / 2) % 2]); });
  crowd.done();
  return crowd.group;
}
