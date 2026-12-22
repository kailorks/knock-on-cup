// A whole racer: body, four turning wheels, the piece at the wheel, and the pipes' fire.
import * as THREE from '../../vendor/three.module.min.js';
import { cone, weld } from './build-from-parts.js';
import { inkedMesh } from '../view/toon-paint.js';
import { kartBody, wheelParts, wheelSpots } from './kart-body.js';
import { twelveFigures } from './twelve-figures.js';

const flameHot = new THREE.MeshBasicMaterial({ color: '#fff2a8' }), flameCool = new THREE.MeshBasicMaterial({ color: '#ff8a1f', transparent: true, opacity: 0.92 });
export const SCALE = 1.22;

export function racerModel(racer) {
  const whole = new THREE.Group(), tilt = new THREE.Group(), body = inkedMesh(weld(kartBody(racer)), 0.045), piece = inkedMesh(weld(twelveFigures[racer.key](racer)), 0.045);
  piece.position.set(0, 0.6, -0.12); piece.scale.setScalar(1.12);
  tilt.add(body, piece);
  const wheel = weld(wheelParts(racer.trim)), wheels = wheelSpots.map(([x, y, z, front]) => { const w = inkedMesh(wheel, 0.04); w.position.set(x, y, z); w.front = front; w.rotation.order = 'YXZ'; tilt.add(w); return w; });
  const flames = [-0.52, 0.52].map((x) => { const g = new THREE.Group(), outer = new THREE.Mesh(cone(0.3, 1.7), flameCool), inner = new THREE.Mesh(cone(0.16, 1.0), flameHot); for (const m of [outer, inner]) m.rotation.x = -Math.PI / 2; outer.position.z = -0.85; inner.position.z = -0.5; g.add(outer, inner); g.position.set(x, 0.62, -1.7); g.visible = false; tilt.add(g); return g; });
  whole.add(tilt); whole.scale.setScalar(SCALE);
  return { whole, tilt, body, piece, wheels, flames };
}
