// The hidden shortcut's door: a row of tiles in the fence's own colours. Hit them and they fly.
import * as THREE from '../../vendor/three.module.min.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { dominoTile } from '../figures/domino-tile.js';
import { solidCrowd } from '../look/lacquer-paint.js';

export function wallOfTilesAcrossTheLane(cuts, world) {
  const cut = cuts.find((c) => c.kind === 'wall'), group = new THREE.Group();
  if (!cut) return { group, draw() {} };
  const count = 6, crowd = solidCrowd(dominoTile(4, 2, { thick: 0.42 }), count, 0.04), m = new THREE.Object3D(); m.rotation.order = 'YXZ'; group.add(crowd.group);
  const spots = Array.from({ length: count }, (_, i) => besideTheLine(cut.line, cut.gateAt, (i - 2.5) * 1.42));
  spots.forEach((p, i) => crowd.paint(i, new THREE.Color(world.fence[i % 2]).lerp(new THREE.Color('#ffffff'), 0.25)));
  return { group, draw() { const t = cut.away > 0 ? Math.min(1, (9 - cut.away) * 1.6) : 0, back = cut.away > 0 && cut.away < 0.6 ? cut.away / 0.6 : 1; spots.forEach((p, i) => { const f = t * back, out = f * (6 + (i % 3) * 2.5); m.position.set(p.x + p.tx * out - p.tz * (i - 2.5) * f * 1.4, heightAt(p.x, p.z) + Math.sin(Math.PI * Math.min(1, f)) * (3 + (i % 2) * 2), p.z + p.tz * out + p.tx * (i - 2.5) * f * 1.4); m.rotation.set(f * (4.6 + i), p.course, f * (i - 2.5)); m.scale.set(1.35, 1.1, 1); m.updateMatrix(); crowd.put(i, m.matrix); }); crowd.done(); } };
}
