// One warm sun that follows the player, so shadows stay sharp, and a cool fill from the sky.
import * as THREE from '../../vendor/three.module.min.js';
export function sunAndShade(world) {
  const group = new THREE.Group(), sun = new THREE.DirectionalLight(world.sun, 2.5), fill = new THREE.HemisphereLight('#ffffff', world.shade, 1.55), away = new THREE.Vector3(-46, 78, -34);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.06;
  Object.assign(sun.shadow.camera, { left: -72, right: 72, top: 72, bottom: -72, near: 1, far: 240 });
  group.add(sun, sun.target, fill);
  return { group, follow(x, y, z) { sun.position.set(x, y, z).add(away); sun.target.position.set(x, y, z); } };
}
