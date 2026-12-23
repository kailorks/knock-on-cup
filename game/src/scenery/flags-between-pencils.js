// Strings of little flags across the road, held up by pencils stuck in the board. They make speed easy to feel.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, VERGE } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { cone, drum, weld } from '../figures/build-from-parts.js';
import { solidCrowd } from '../look/lacquer-paint.js';

const APART = 118, TALL = 11.5, FLAGS = 17, OUT = HALF_ROAD + VERGE + 1.7;
const pencil = weld([[drum(0.42, 0.42, TALL, 6), '#ffffff', 0, TALL / 2, 0], [cone(0.44, 1.3, 6), '#f4d3a0', 0, TALL + 0.65, 0], [cone(0.17, 0.5, 6), '#1d2033', 0, TALL + 1.12, 0], [drum(0.47, 0.47, 0.5, 6), '#c9ced9', 0, 0.9, 0]]);

export function flagsBetweenPencils(track, world, isClear) {
  const group = new THREE.Group(), L = track.length, many = Math.floor(L / APART), strings = [];
  for (let i = 0; i < many; i++) {
    const s = 62 + (i * (L - 124)) / Math.max(1, many - 1), a = besideTheLine(track.line, s, -OUT), b = besideTheLine(track.line, s, OUT);
    if (isClear(a.x, a.z, 0.5) && isClear(b.x, b.z, 0.5)) strings.push([a, b]);
  }
  if (!strings.length) return group;
  const poles = solidCrowd(pencil, strings.length * 2, 0.06), m = new THREE.Object3D(), colours = [world.banner, ...world.crowd].map((c) => new THREE.Color(c));
  const at = [], paint = [], cord = [], flag = (x, y, z, dx, dz, c) => { at.push(x - dx, y, z - dz, x + dx, y, z + dz, x, y - 1.5, z); for (let k = 0; k < 3; k++) paint.push(c.r, c.g, c.b); };
  strings.forEach(([a, b], i) => {
    const ends = [a, b].map((p) => ({ x: p.x, z: p.z, y: heightAt(p.x, p.z) + TALL - 0.6 }));
    ends.forEach((p, e) => { m.position.set(p.x, p.y - TALL + 0.4, p.z); m.rotation.set(0, a.course, 0); m.updateMatrix(); poles.put(i * 2 + e, m.matrix); poles.paint(i * 2 + e, colours[(i + e) % colours.length]); });
    const on = (t) => [ends[0].x + (ends[1].x - ends[0].x) * t, ends[0].y + (ends[1].y - ends[0].y) * t - Math.sin(Math.PI * t) * 2, ends[0].z + (ends[1].z - ends[0].z) * t], dx = (ends[1].x - ends[0].x) / FLAGS * 0.36, dz = (ends[1].z - ends[0].z) / FLAGS * 0.36;
    for (let k = 0; k < FLAGS; k++) { flag(...on((k + 0.5) / FLAGS), dx, dz, colours[(k + i) % colours.length]); cord.push(...on(k / FLAGS), ...on((k + 1) / FLAGS)); }
  });
  poles.done();
  const cloth = new THREE.BufferGeometry(); cloth.setAttribute('position', new THREE.Float32BufferAttribute(at, 3)); cloth.setAttribute('color', new THREE.Float32BufferAttribute(paint, 3)); cloth.computeVertexNormals();
  const flags = new THREE.Mesh(cloth, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide })), line = new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(cord, 3)), new THREE.LineBasicMaterial({ color: '#1d2033' })); flags.castShadow = true;
  group.add(poles.group, flags, line);
  return group;
}
