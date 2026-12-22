// A bag of little solids: dust from the verge, pips from a drift, chips from a wall.
import * as THREE from '../../vendor/three.module.min.js';
const MOST = 420;
export function puffsAndSparks() {
  const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshBasicMaterial(), MOST), m = new THREE.Object3D(), c = new THREE.Color(), bits = []; let next = 0;
  mesh.frustumCulled = false; for (let i = 0; i < MOST; i++) { bits.push({ life: 0 }); mesh.setColorAt(i, c.set('#fff')); }
  return {
    group: mesh,
    throwOne(x, y, z, vx, vy, vz, { colour = '#ffffff', size = 0.3, grow = 0, life = 0.5, fall = 0 } = {}) { const b = bits[next]; Object.assign(b, { x, y, z, vx, vy, vz, size, grow, life, full: life, fall }); mesh.setColorAt(next, c.set(colour)); mesh.instanceColor.needsUpdate = true; next = (next + 1) % MOST; },
    draw(dt) { bits.forEach((b, i) => { if (b.life > 0) { b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.vy -= b.fall * dt; b.size += b.grow * dt; } const k = b.life > 0 ? Math.min(1, (b.life / b.full) * 1.8) : 0; m.position.set(b.x ?? 0, k ? b.y : -50, b.z ?? 0); m.scale.setScalar(Math.max(0.0001, (b.size ?? 0) * k)); m.updateMatrix(); mesh.setMatrixAt(i, m.matrix); }); mesh.instanceMatrix.needsUpdate = true; },
  };
}
