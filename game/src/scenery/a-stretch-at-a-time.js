// Hundreds of small things round a lap are drawn in stretches, so the ones behind you cost nothing.
import * as THREE from '../../vendor/three.module.min.js';
import { solidCrowd } from '../look/lacquer-paint.js';
const STRETCHES = 10;
/** `spots` in order round the lap. `place(spot, helper)` sets the helper and may return a colour. */
export function aStretchAtATime(shape, spots, place, { paint, shades = true } = {}) {
  const group = new THREE.Group(), m = new THREE.Object3D(), each = Math.max(1, Math.ceil(spots.length / STRETCHES)); m.rotation.order = 'YXZ';
  for (let from = 0; from < spots.length; from += each) {
    const some = spots.slice(from, from + each), crowd = solidCrowd(shape, some.length, 0, paint, { inOnePlace: true, shades });
    some.forEach((spot, i) => { const colour = place(spot, m); m.updateMatrix(); crowd.put(i, m.matrix); if (colour) crowd.paint(i, colour); }); crowd.done(); group.add(crowd.group);
  }
  return group;
}
