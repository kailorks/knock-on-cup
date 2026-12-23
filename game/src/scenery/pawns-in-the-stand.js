// The crowd: rows of pawns either side of the finish straight, hopping when the pack comes by.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, VERGE } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { box, weld } from '../figures/build-from-parts.js';
import { pawnInTheCrowd } from './a-pawn-in-the-crowd.js';
import { solidCrowd, solidMesh } from '../look/lacquer-paint.js';

export function pawnsInTheStand(track, world) {
  const group = new THREE.Group(), pawn = pawnInTheCrowd(), seats = [], L = track.length;
  const landing = track.runs.filter((r) => !r.opens);
  for (const side of [-1, 1]) for (const [from, to] of [[-24, -7], [9, 44]]) {
    const middle = (from + to) / 2, b = besideTheLine(track.line, middle, side * (HALF_ROAD + VERGE + 5.4)), straightEnough = Math.abs(besideTheLine(track.line, from).course - besideTheLine(track.line, to).course) < 0.35;
    if (!straightEnough || landing.some((r) => r.side === side && Math.abs(((r.land + L / 2) % L) - L / 2 - middle) < (to - from) / 2 + 6)) continue;
    for (const s of [from, middle, to]) { const p = besideTheLine(track.line, s, side * (HALF_ROAD + VERGE + 7)); if (track.shortcuts.some((c) => { for (let i = 0; i < c.line.n; i += 4) if (Math.hypot(c.line.x[i] - p.x, c.line.z[i] - p.z) < 11) return true; return false; })) seats.blocked = true; }
    if (seats.blocked) { seats.blocked = false; continue; }
    const stand = solidMesh(weld([0, 1, 2].map((r) => [box(1.9, 1.1 + r * 1.1, to - from), r % 2 ? '#fff6e0' : world.banner, side * (r - 1) * 1.9, (1.1 + r * 1.1) / 2, 0])), 0.07);
    stand.position.set(b.x, heightAt(b.x, b.z) - 0.4, b.z); stand.rotation.y = b.course + Math.PI; stand.scale.x = 1; group.add(stand);
    // the stand's local x runs to the left of the road once turned about, so its rows climb away from it
    for (let r = 0; r < 3; r++) for (let s = from + 0.8; s < to; s += 1.55) { const p = besideTheLine(track.line, s, side * (HALF_ROAD + VERGE + 5.4 + (r - 1) * 1.9)); seats.push({ x: p.x, z: p.z, y: heightAt(b.x, b.z) - 0.4 + 1.1 + r * 1.1, turn: p.course + side * Math.PI / 2, k: seats.length, room: 2.2 }); }
  }
  group.children.forEach((stand) => { stand.rotation.y -= Math.PI; });
  if (!seats.length) return { group, seats, cheer() {} };
  const crowd = solidCrowd(pawn, seats.length, 0.05, undefined, { inOnePlace: true }), m = new THREE.Object3D();
  seats.forEach((p, i) => crowd.paint(i, new THREE.Color(world.crowd[(p.k * 7) % world.crowd.length])));
  group.add(crowd.group);
  return { group, seats, cheer(time, how) { seats.forEach((p, i) => { m.position.set(p.x, p.y + Math.max(0, Math.sin(time * 7 + i * 1.7)) * how, p.z); m.rotation.y = p.turn; m.updateMatrix(); crowd.put(i, m.matrix); }); crowd.done(); } };
}
