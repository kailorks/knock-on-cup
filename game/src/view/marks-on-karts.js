// Signs that float over a kart: king, safe, and wading in sand.
import * as THREE from '../../vendor/three.module.min.js';
import { ball, cone, drum, weld } from '../figures/build-from-parts.js';
import { inkedMesh } from './toon-paint.js';
const crown = weld([[drum(0.62, 0.56, 0.4, 18), '#ffc21a'], ...[0, 1, 2, 3, 4, 5].flatMap((i) => { const a = (i / 6) * Math.PI * 2; return [[cone(0.2, 0.55, 8), '#ffc21a', Math.sin(a) * 0.46, 0.42, Math.cos(a) * 0.46], [ball(0.11, 8, 6), '#e8322e', Math.sin(a) * 0.46, 0.74, Math.cos(a) * 0.46]]; })]);
const timer = weld([[cone(0.42, 0.62, 14), '#ffb469', 0, 0.3, 0, Math.PI], [cone(0.42, 0.62, 14), '#ff7a1a', 0, -0.3, 0], [drum(0.5, 0.5, 0.12), '#7a4326', 0, 0.66, 0], [drum(0.5, 0.5, 0.12), '#7a4326', 0, -0.66, 0]]);
export function crownModel() { const m = inkedMesh(crown, 0.05); m.position.y = 3.3; return m; }
export function sandAbove() { const m = inkedMesh(timer, 0.05); m.position.y = 3.5; return m; }
export function safeRing() {
  const g = new THREE.Group(), paint = new THREE.MeshBasicMaterial({ color: '#7ef0ff' }), shape = new THREE.BoxGeometry(0.5, 0.18, 0.18);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2, b = new THREE.Mesh(shape, paint); b.position.set(Math.sin(a) * 2, 0.9, Math.cos(a) * 2); b.rotation.y = a; g.add(b); }
  return g;
}
