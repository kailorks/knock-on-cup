// A bag of little solids: dust from the verge, pips from a drift, chips from a wall.
import * as THREE from '../../vendor/three.module.min.js';
const MOST = 420;
export function puffsAndSparks() {
  const mesh = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), new THREE.MeshBasicMaterial(), MOST), m = new THREE.Object3D(), c = new THREE.Color(), bits = []; let next = 0;
  mesh.frustumCulled = false; for (let i = 0; i < MOST; i++) { bits.push({ life: 0 }); mesh.setColorAt(i, c.set('#fff')); }
  return {
    group: mesh,
    throwOne(x, y, z, vx, vy, vz, { colour = '#ffffff', size = 0.3, grow = 0, life = 0.5, fall = 0 } = {}) { const b = bits[next]; Object.assign(b, { x, y, z, vx, vy, vz, size, grow, life, full: life, fall, colour }); next = (next + 1) % MOST; },
    draw(dt) {
      let seen = 0; // only the ones still in the air are sent to be drawn
      bits.forEach((b) => {
        if (!(b.life > 0)) return; b.life -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt; b.vy -= b.fall * dt; b.size += b.grow * dt; if (b.life <= 0) return;
        m.position.set(b.x, b.y, b.z); m.scale.setScalar(Math.max(0.0001, b.size * Math.min(1, (b.life / b.full) * 1.8))); m.updateMatrix(); mesh.setMatrixAt(seen, m.matrix); mesh.setColorAt(seen, c.set(b.colour)); seen++;
      });
      mesh.count = seen; mesh.instanceMatrix.needsUpdate = mesh.instanceColor.needsUpdate = true;
    },
  };
}
