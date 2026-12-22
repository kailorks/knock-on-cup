// Pawns bank up on steps on the outside of every corner, and hop as the pack comes through.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, VERGE } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { box, inkHull, weld } from '../figures/build-from-parts.js';
import { inkedCrowd } from '../view/toon-paint.js';
import { pawnInTheCrowd } from './a-pawn-in-the-crowd.js';

const ROWS = 4, STEP = 0.95, DEEP = 1.7, LONG = 12, SEAT = 1.55, HEARS_FROM = 95;

export function crowdsAtTheCorners(track, world, isClear) {
  const group = new THREE.Group(), stands = [], seats = [], L = track.length;
  const wanted = track.corners.flatMap((c) => [-15, 0, 15].map((off) => ({ s: (c.apex + off + L) % L, side: -c.way }))).concat(track.runs.map((r) => ({ s: r.land, side: -r.side })));
  for (const { s, side } of wanted) {
    const b = besideTheLine(track.line, s, side * (HALF_ROAD + VERGE + 1.6 + (ROWS * DEEP) / 2)), ends = [-0.5, 0, 0.5].map((e) => [b.x + Math.sin(b.course) * e * LONG, b.z + Math.cos(b.course) * e * LONG]);
    if (!ends.every(([x, z]) => isClear(x, z, 3.6)) || stands.some((q) => Math.hypot(q.x - b.x, q.z - b.z) < LONG + 1)) continue;
    const out = { x: (b.x - besideTheLine(track.line, s).x), z: (b.z - besideTheLine(track.line, s).z) }, far = Math.hypot(out.x, out.z), stand = { x: b.x, z: b.z, y: heightAt(b.x, b.z) - 0.5, turn: Math.atan2(out.x, out.z), ox: out.x / far, oz: out.z / far, seats: [] };
    stands.push(stand);
    for (let r = 0; r < ROWS; r++) for (let a = 0.8; a < LONG; a += SEAT) {
      const along = a - LONG / 2, deep = (r - (ROWS - 1) / 2) * DEEP; if ((a * 7.3 + r * 3.1 + s) % 5 < 0.45) continue;
      const seat = { x: b.x + stand.ox * deep + stand.oz * along, y: stand.y + 0.5 + (r + 1) * STEP, z: b.z + stand.oz * deep - stand.ox * along, turn: stand.turn + Math.PI, at: seats.length }; seats.push(seat); stand.seats.push(seat);
    }
  }
  if (!seats.length) return { group, stands, cheer() {} };
  const steps = weld(Array.from({ length: ROWS }, (_, r) => { const high = 0.5 + (r + 1) * STEP; return [box(LONG, high, DEEP), r % 2 ? world.fence[0] : world.banner, 0, high / 2, (r - (ROWS - 1) / 2) * DEEP]; }));
  const benches = inkedCrowd(steps, stands.length, 0.06), pawn = pawnInTheCrowd(), hull = inkHull(pawn, 0.05), m = new THREE.Object3D();
  stands.forEach((q, i) => { m.position.set(q.x, q.y, q.z); m.rotation.set(0, q.turn, 0); m.updateMatrix(); benches.put(i, m.matrix); }); benches.done();
  const sit = (q, how, time) => { q.seats.forEach((p, i) => { m.position.set(p.x, p.y + Math.max(0, Math.sin(time * 7 + p.at * 1.7)) * how, p.z); m.rotation.set(0, p.turn, 0); m.updateMatrix(); q.crowd.put(i, m.matrix); }); q.crowd.done(); };
  for (const q of stands) { q.crowd = inkedCrowd(pawn, q.seats.length, 0.05, undefined, { inOnePlace: true, hull }); q.seats.forEach((p, i) => q.crowd.paint(i, new THREE.Color(world.crowd[(p.at * 7) % world.crowd.length]))); sit(q, 0, 0); group.add(q.crowd.group); }
  group.add(benches.group);
  return { group, stands, cheer(time, how, near) { for (const q of stands) if (Math.hypot(q.x - near.x, q.z - near.z) < HEARS_FROM) sit(q, how, time); } };
}
