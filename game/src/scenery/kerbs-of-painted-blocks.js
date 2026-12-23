// Wooden blocks, painted turn about, down both sides of every corner.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { loopGap, wrap } from '../kit/small-sums.js';
import { tileShape, weld } from '../figures/build-from-parts.js';
import { aStretchAtATime } from './a-stretch-at-a-time.js';

const LONG = 2.3;
export function kerbsOfPaintedBlocks(track, world) {
  const L = track.length, spots = [], many = Math.floor(L / LONG), long = L / many;
  for (let i = 0; i < many; i++) for (const side of [-1, 1]) {
    const s = i * long, near = track.corners.some((c) => { const mid = loopGap(c.apex, s, L), half = Math.max(13, wrap(c.to - c.from, L) / 2 + 5); return Math.abs(mid) < half && (c.way === side || Math.abs(mid) > half * 0.3); });
    if (near && !track.shortcuts.some((c) => c.side === side && [c.from, c.to].some((m) => Math.abs(loopGap(m, s, L)) < 13))) spots.push({ ...besideTheLine(track.line, s, side * (HALF_ROAD + 0.62)), i, side });
  }
  const block = weld([[tileShape(1.15, long - 0.1, 0.42, 0.14, 1), '#ffffff', 0, 0.1, -(long - 0.1) / 2, Math.PI / 2]]), paints = world.kerb.map((k) => new THREE.Color(k));
  return aStretchAtATime(block, spots, (p, m) => { m.position.set(p.x, heightAt(p.x, p.z), p.z); m.rotation.set(0, p.course, p.side * -0.16); return paints[p.i % 2]; });
}
