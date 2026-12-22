// Stands the world's big pieces about the board, never on the road and never across a shortcut.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, SHORTCUT_HALF, VERGE } from '../tracks/road-measures.js';
import { whereOnTheLine } from '../tracks/where-on-the-line.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { seededDice } from '../kit/seeded-dice.js';
import { sceneryShapes } from '../figures/scenery-shapes.js';
import { inkedCrowd } from '../view/toon-paint.js';

export function scatterBigPieces(track, world) {
  const group = new THREE.Group(), dice = seededDice(track.circuit.key.length * 977 + track.line.n), taken = [], { line } = track;
  const free = (x, z, room) => whereOnTheLine(line, x, z).away > HALF_ROAD + VERGE + room && track.shortcuts.every((c) => whereOnTheLine(c.line, x, z).away > SHORTCUT_HALF + 1.5 + room) && taken.every((t) => Math.hypot(t.x - x, t.z - z) > t.room + room) && !track.runs.some((r) => { const p = besideTheLine(line, r.land, r.side * (HALF_ROAD + VERGE)); return Math.hypot(p.x - x, p.z - z) < room + 7; });
  const m = new THREE.Object3D();
  for (const [shape, many, low, high, beside] of sceneryShapes[world.key]) {
    shape.computeBoundingSphere(); const wide = Math.hypot(shape.boundingBox?.max.x ?? 0, 0) || shape.boundingSphere.radius * 0.62, spots = [];
    for (let tries = 0; tries < many * 9 && spots.length < many; tries++) {
      const scale = dice.between(low, high), near = dice() < 0.72, s = dice() * track.length, side = (dice() < 0.5 ? -1 : 1) * (HALF_ROAD + VERGE + beside * scale * (near ? dice.between(0.7, 1.7) : dice.between(3, 9)));
      const p = besideTheLine(line, s, side), room = wide * scale;
      if (!free(p.x, p.z, room)) continue;
      taken.push({ x: p.x, z: p.z, room }); spots.push({ ...p, scale, turn: p.course + Math.PI + dice.between(-0.7, 0.7) });
    }
    const crowd = inkedCrowd(shape, spots.length, 0.09);
    spots.forEach((p, i) => { m.position.set(p.x, heightAt(p.x, p.z) - 0.1, p.z); m.rotation.set(0, p.turn, 0); m.scale.setScalar(p.scale); m.updateMatrix(); crowd.put(i, m.matrix); });
    crowd.done(); group.add(crowd.group);
  }
  return group;
}
