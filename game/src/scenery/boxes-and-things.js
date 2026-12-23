// Tile boxes turning over the road, and whatever has been thrown along it.
import * as THREE from '../../vendor/three.module.min.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { boxModel, itemModels } from '../figures/item-models.js';
import { solidCrowd, solidMesh } from '../look/lacquer-paint.js';

export function boxesAndThings(track, boxes) {
  const group = new THREE.Group(), crowd = solidCrowd(boxModel(), Math.max(1, boxes.length), 0.06), m = new THREE.Object3D(), shapes = {}, live = new Map(); group.add(crowd.group);
  const spots = boxes.map((b) => besideTheLine(track.line, b.s, b.side));
  return {
    group,
    draw(time, things) {
      boxes.forEach((b, i) => { const p = spots[i], up = b.away > 0 ? Math.max(0.001, 1 - b.away * 3) : 1; m.position.set(p.x, heightAt(p.x, p.z) + 2.0 + Math.sin(time * 3 + i) * 0.16, p.z); m.rotation.set(0, p.course + Math.sin(time * 1.6 + i * 0.7) * 0.6, 0); m.scale.setScalar(1.42 * up); m.updateMatrix(); crowd.put(i, m.matrix); });
      crowd.done();
      for (const thing of things) {
        let shape = live.get(thing.id);
        if (!shape) { shapes[thing.kind] ??= itemModels[thing.kind](); shape = solidMesh(shapes[thing.kind], 0.06); if (thing.kind === 'wall') { const more = shape.clone(); shape.position.x = 0; const pair = new THREE.Group(); for (const x of [-1.8, 0, 1.8]) { const one = shape.clone(); one.position.x = x; pair.add(one); } shape = pair; void more; } live.set(thing.id, shape); group.add(shape); }
        const p = besideTheLine(track.line, thing.s, thing.side); shape.position.set(p.x, heightAt(p.x, p.z) + 0.1, p.z); shape.rotation.order = 'YXZ'; shape.rotation.y = p.course + (thing.kind === 'top' ? time * 16 : thing.kind === 'jacks' ? thing.id : 0); if (thing.kind === 'marble') shape.rotation.x = 0; shape.scale.setScalar(Math.min(1, 0.3 + thing.age * 5));
      }
      for (const [id, shape] of live) if (!things.some((t) => t.id === id)) { group.remove(shape); live.delete(id); }
    },
  };
}
