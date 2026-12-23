// A whole racer: kart, four turning wheels, the piece at the wheel with two faces, and the pipes' fire.
import * as THREE from '../../vendor/three.module.min.js';
import { weld } from './build-from-parts.js';
import { solidMesh } from '../look/lacquer-paint.js';
import { pipeFlame } from '../feel/pipe-flames.js';
import { kartFor } from './karts/twelve-karts.js';
import { wheelParts, wheelSpots } from './kart-wheels.js';
import { faceParts } from './face.js';
import { twelveFigures } from './twelve-figures.js';

export const SCALE = 1.3;
export function racerModel(racer) {
  const whole = new THREE.Group(), tilt = new THREE.Group(), body = solidMesh(weld(kartFor(racer)), 0.04), parts = twelveFigures[racer.key](racer), { face } = parts.find((p) => p.face), piece = solidMesh(weld(parts.filter((p) => !p.face)), 0.04);
  const calm = solidMesh(weld(faceParts(face, 'calm')), 0), fright = solidMesh(weld(faceParts(face, 'fright')), 0); fright.visible = false; piece.add(calm, fright);
  piece.position.set(0, 0.66, -0.3); piece.scale.setScalar(1.34); tilt.add(body, piece);
  const wheel = weld(wheelParts(racer.trim)), wheels = wheelSpots.map(([x, y, z, front]) => { const w = solidMesh(wheel, 0); w.position.set(x, y, z); w.front = front; w.rotation.order = 'YXZ'; tilt.add(w); return w; });
  const flames = [-0.54, 0.54].map((x) => { const f = pipeFlame(); f.position.set(x, 0.64, -1.78); f.visible = false; tilt.add(f); return f; });
  whole.add(tilt); whole.scale.setScalar(SCALE);
  return { whole, tilt, body, piece, wheels, flames, feel(afraid) { calm.visible = !afraid; fright.visible = afraid; } };
}
