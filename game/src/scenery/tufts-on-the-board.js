// Small tufts of felt, thick near the road and thin far off, so the ground rushes by.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, VERGE } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { seededDice } from '../kit/seeded-dice.js';
import { cone, weld } from '../figures/build-from-parts.js';
import { aStretchAtATime } from './a-stretch-at-a-time.js';
import { matte } from '../look/lacquer-paint.js';

export function tuftsOnTheBoard(track, world, isClear, stands) {
  const underAStand = (p) => stands.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < (q.room ?? 7.6));
  const dice = seededDice(track.line.n + 41), spots = [], many = Math.round(track.length * 1.5);
  for (let i = 0; i < many; i++) { const side = (dice() < 0.5 ? -1 : 1) * (HALF_ROAD + VERGE + 1.2 + dice() ** 2 * 60), s = dice() * track.length, p = besideTheLine(track.line, s, side); if (isClear(p.x, p.z, 0.8) && !underAStand(p)) spots.push({ s, x: p.x, z: p.z, size: dice.between(0.7, 1.7), turn: dice() * 6.283 }); }
  const blades = weld([[cone(0.24, 1.1, 4), '#ffffff', 0, 0.5, 0], [cone(0.2, 0.8, 4), '#ffffff', 0.3, 0.34, 0.06, 0, 0, -0.45], [cone(0.2, 0.8, 4), '#ffffff', -0.3, 0.34, -0.06, 0, 0, 0.45]]);
  spots.sort((a, b) => a.s - b.s);
  return aStretchAtATime(blades, spots, (p, m) => { m.position.set(p.x, heightAt(p.x, p.z) - 0.05, p.z); m.rotation.set(0, p.turn, 0); m.scale.setScalar(p.size); }, { paint: matte({ color: new THREE.Color(world.ground[1]).multiplyScalar(0.72) }), shades: false });
}
