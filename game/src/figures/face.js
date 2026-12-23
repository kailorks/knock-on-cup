// Every piece has a face, and it changes: calm most of the time, horrified when a slab is coming down on it.
import * as THREE from '../../vendor/three.module.min.js';
import { ball } from './build-from-parts.js';
/** A figure says where its face goes; the face itself is built apart, because it moves. */
export const faceAt = (y, z, apart = 0.17, size = 0.13) => [{ face: { y, z, apart: apart * 1.18, size: size * 1.35 } }];
const smile = (r, thick) => new THREE.TorusGeometry(r, thick, 6, 14, Math.PI);
export function faceParts({ y, z, apart, size }, mood) {
  const wide = mood === 'fright' ? 1.32 : 1, look = mood === 'fright' ? 0.42 : 0.62;
  return [-1, 1].flatMap((s) => [
    [ball(size, 16, 12), '#ffffff', s * apart, y, z, 0, 0, 0, [wide, 1.2 * wide, 0.72]], [ball(size * look, 12, 9), '#1b1d2a', s * apart * 0.94, y + 0.01, z + size * 0.5 * wide, 0, 0, 0, [1, 1.2, 0.6]], [ball(size * 0.17, 8, 6), '#ffffff', s * apart * 0.94 - size * 0.18, y + size * 0.32, z + size * 0.86 * wide],
  ]).concat(mood === 'fright' ? [[ball(size * 0.62, 12, 9), '#5a1020', 0, y - size * 2.2, z + size * 0.1, 0, 0, 0, [0.9, 1.35, 0.5]]] : [[smile(size * 0.8, size * 0.14), '#1b1d2a', 0, y - size * 1.35, z + size * 0.34, 0.2, 0, Math.PI]]);
}
