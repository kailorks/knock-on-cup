// One warm lamp that follows the player, so shadows stay sharp, and a cool fill from the rest of the room.
import * as THREE from '../../vendor/three.module.min.js';
export function sunAndShade(world) {
  const group = new THREE.Group(), sun = new THREE.DirectionalLight(world.sun, 3.5), fill = new THREE.HemisphereLight('#ffffff', world.shade, 0.95), away = new THREE.Vector3(-52, 74, -30);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.05; sun.shadow.radius = 2.5;
  Object.assign(sun.shadow.camera, { left: -78, right: 78, top: 78, bottom: -78, near: 1, far: 260 });
  group.add(sun, sun.target, fill);
  return { group, /** A coarser shadow, for a slow machine. */ cheapen(step) { const dots = step ? 1024 : 2048; if (sun.shadow.mapSize.x === dots) return; sun.shadow.mapSize.set(dots, dots); sun.shadow.map?.dispose(); sun.shadow.map = null; }, follow(x, y, z) { sun.position.set(x, y, z).add(away); sun.target.position.set(x, y, z); } };
}
