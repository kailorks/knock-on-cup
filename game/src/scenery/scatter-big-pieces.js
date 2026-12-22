// Stands the world's big pieces about the board, never on the road and never across a shortcut.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, VERGE } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { seededDice } from '../kit/seeded-dice.js';
import { sceneryShapes } from '../figures/scenery-shapes.js';
import { inkHull } from '../figures/build-from-parts.js';
import { inkedCrowd } from '../view/toon-paint.js';

const MORE = 2.5, BIGGER = 1.3, PARTS = 6;
export function scatterBigPieces(track, world, isClear, stands) {
  const group = new THREE.Group(), dice = seededDice(track.circuit.key.length * 977 + track.line.n), taken = stands.map((q) => ({ x: q.x, z: q.z, room: 7.5 })), { line } = track;
  const free = (x, z, room) => isClear(x, z, room) && taken.every((t) => Math.hypot(t.x - x, t.z - z) > t.room + room);
  const m = new THREE.Object3D();
  for (const [shape, many, low, high, beside] of sceneryShapes[world.key]) {
    shape.computeBoundingSphere(); const wide = Math.hypot(shape.boundingBox?.max.x ?? 0, 0) || shape.boundingSphere.radius * 0.62, spots = [], wanted = Math.round(many * MORE);
    for (let tries = 0; tries < wanted * 9 && spots.length < wanted; tries++) {
      const scale = dice.between(low, high) * BIGGER, near = dice() < 0.62, s = dice() * track.length, side = (dice() < 0.5 ? -1 : 1) * (HALF_ROAD + VERGE + beside * scale * (near ? dice.between(0.7, 1.7) : dice.between(3, 9)));
      const p = besideTheLine(line, s, side), room = wide * scale;
      if (!free(p.x, p.z, room)) continue;
      taken.push({ x: p.x, z: p.z, room }); spots.push({ ...p, s, scale, turn: p.course + Math.PI + dice.between(-0.7, 0.7) });
    }
    const hull = inkHull(shape, 0.09);
    for (let part = 0; part < PARTS; part++) { // one stretch of the lap at a time, so what is behind you is never drawn
      const here = spots.filter((p) => Math.min(PARTS - 1, Math.floor((p.s / track.length) * PARTS)) === part); if (!here.length) continue;
      const crowd = inkedCrowd(shape, here.length, 0.09, undefined, { inOnePlace: true, hull });
      here.forEach((p, i) => { m.position.set(p.x, heightAt(p.x, p.z) - 0.1, p.z); m.rotation.set(0, p.turn, 0); m.scale.setScalar(p.scale); m.updateMatrix(); crowd.put(i, m.matrix); });
      crowd.done(); group.add(crowd.group);
    }
  }
  return group;
}
