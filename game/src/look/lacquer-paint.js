// The two finishes on this table. Pieces are lacquered and shine; boards, felt and card are matte.
import * as THREE from '../../vendor/three.module.min.js';
import { inkHull } from '../figures/build-from-parts.js';

export const INK = '#1d2033';
export const matte = (more = {}) => new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0, envMapIntensity: 0.8, ...more });

/** Metal and rubber are told apart by a number painted on every corner: nought lacquer, one metal, two rubber. */
function withFinishes(paint) {
  paint.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute float finish; varying float howFinished;').replace('#include <begin_vertex>', '#include <begin_vertex>\nhowFinished = finish;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nvarying float howFinished;')
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = howFinished > 1.5 ? 0.78 : howFinished > 0.5 ? 0.28 : roughness;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = howFinished > 0.5 && howFinished < 1.5 ? 0.9 : 0.0;')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nif (howFinished > 1.5) material.clearcoat = 0.0;');
  };
  return paint;
}
export const lacquer = withFinishes(new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, clearcoat: 0.65, clearcoatRoughness: 0.14 }));
export const inkPaint = new THREE.MeshBasicMaterial({ color: '#14121c', side: THREE.BackSide });

export function solidMesh(solid, ink = 0.05, paint = lacquer) {
  const group = new THREE.Group(), body = new THREE.Mesh(solid, paint);
  body.castShadow = true; body.receiveShadow = true; group.add(body); group.body = body;
  if (ink) group.add(new THREE.Mesh(inkHull(solid, ink * 0.6), inkPaint));
  return group;
}
/** Many of one shape. Give `inOnePlace` when they stand together, and they are skipped whenever that place is out of the picture. */
export function solidCrowd(solid, count, ink = 0, paint = lacquer, { inOnePlace = false, shades = true } = {}) {
  const body = new THREE.InstancedMesh(solid, paint, count), group = new THREE.Group(); body.castShadow = shades; body.receiveShadow = true; body.frustumCulled = inOnePlace; group.add(body);
  return { group, body, put(i, matrix) { body.setMatrixAt(i, matrix); }, paint(i, colour) { body.setColorAt(i, colour); }, done() { body.instanceMatrix.needsUpdate = true; if (body.instanceColor) body.instanceColor.needsUpdate = true; } };
}
