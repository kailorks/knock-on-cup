// Black stripes left by a drift. The oldest are painted over first.
import * as THREE from '../../vendor/three.module.min.js';
import { heightAt } from '../worlds/rolling-ground.js';
const MOST = 1400;
export function tyreMarks() {
  const at = new Float32Array(MOST * 18), g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(at, 3));
  const mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#14151f', transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -10, polygonOffsetUnits: -20 })); mesh.frustumCulled = false; let next = 0; const last = new Map();
  return {
    group: mesh,
    press(key, x, z, course, wide = 0.24) {
      const nx = Math.cos(course) * wide, nz = -Math.sin(course) * wide, now = [x - nx, z - nz, x + nx, z + nz], was = last.get(key); last.set(key, now);
      if (!was || Math.hypot(was[0] - now[0], was[1] - now[1]) > 4) return;
      const p = (a, b) => [a, heightAt(a, b) + 0.17, b], q = [p(was[0], was[1]), p(now[0], now[1]), p(was[2], was[3]), p(was[2], was[3]), p(now[0], now[1]), p(now[2], now[3])]; at.set(q.flat(), next * 18); next = (next + 1) % MOST; g.attributes.position.needsUpdate = true;
    },
    lift: (key) => last.delete(key),
  };
}
