// One small bright tile on the inside of every other corner.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { dominoTile } from '../figures/domino-tile.js';
import { solidCrowd } from '../look/lacquer-paint.js';

export function apexTilesToClip(track, tiles) {
  const crowd = solidCrowd(dominoTile(1, 1, { thick: 0.42 }), Math.max(1, tiles.length), 0.04), m = new THREE.Object3D(); m.rotation.order = 'YXZ';
  const spots = tiles.map((t) => besideTheLine(track.line, t.s, t.side * (HALF_ROAD + 0.55)));
  tiles.forEach((t, i) => crowd.paint(i, new THREE.Color('#7ef0a8')));
  return { group: crowd.group, draw() { tiles.forEach((t, i) => { const p = spots[i], down = t.away > 0 ? Math.min(1, (5 - t.away) * 5, t.away * 2) : 0; m.position.set(p.x, heightAt(p.x, p.z), p.z); m.rotation.set(down * 1.4, p.course, 0); m.scale.set(1.1, 1.0, 1); m.updateMatrix(); crowd.put(i, m.matrix); }); crowd.done(); } };
}
