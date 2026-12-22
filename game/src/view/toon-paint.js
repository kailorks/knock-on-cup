// Three flat tones of light and a line of ink: the only two paints in the cupboard.
import * as THREE from '../../vendor/three.module.min.js';
import { inkHull } from '../figures/build-from-parts.js';

const steps = new THREE.DataTexture(new Uint8Array([150, 212, 255]), 3, 1, THREE.RedFormat);
steps.minFilter = steps.magFilter = THREE.NearestFilter; steps.needsUpdate = true;
export const INK = '#1d2033';
export const toon = (more = {}) => new THREE.MeshToonMaterial({ gradientMap: steps, ...more });
export const colouredToon = toon({ vertexColors: true });
export const inkPaint = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });

export function inkedMesh(solid, ink = 0.05, paint = colouredToon) {
  const group = new THREE.Group(), body = new THREE.Mesh(solid, paint), line = new THREE.Mesh(inkHull(solid, ink), inkPaint);
  body.castShadow = true; body.receiveShadow = true; group.add(body, line); group.body = body;
  return group;
}
export function inkedCrowd(solid, count, ink = 0.05, paint = colouredToon) {
  const body = new THREE.InstancedMesh(solid, paint, count), line = new THREE.InstancedMesh(inkHull(solid, ink), inkPaint, count), group = new THREE.Group();
  body.castShadow = true; body.receiveShadow = true; body.frustumCulled = line.frustumCulled = false;
  group.add(body, line);
  return { group, body, line, put(i, matrix) { body.setMatrixAt(i, matrix); line.setMatrixAt(i, matrix); }, paint(i, colour) { body.setColorAt(i, colour); }, done() { body.instanceMatrix.needsUpdate = line.instanceMatrix.needsUpdate = true; if (body.instanceColor) body.instanceColor.needsUpdate = true; } };
}
