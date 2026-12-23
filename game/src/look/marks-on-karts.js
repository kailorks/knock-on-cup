// Signs that float over a kart: king, safe, and wading in sand.
import * as THREE from '../../vendor/three.module.min.js';
import { ball, cone, drum, weld } from '../figures/build-from-parts.js';
import { solidMesh } from './lacquer-paint.js';
const crown = weld([[drum(0.62, 0.56, 0.4, 18), '#ffc21a'], ...[0, 1, 2, 3, 4, 5].flatMap((i) => { const a = (i / 6) * Math.PI * 2; return [[cone(0.2, 0.55, 8), '#ffc21a', Math.sin(a) * 0.46, 0.42, Math.cos(a) * 0.46], [ball(0.11, 8, 6), '#e8322e', Math.sin(a) * 0.46, 0.74, Math.cos(a) * 0.46]]; })]);
const timer = weld([[cone(0.42, 0.62, 14), '#ffb469', 0, 0.3, 0, Math.PI], [cone(0.42, 0.62, 14), '#ff7a1a', 0, -0.3, 0], [drum(0.5, 0.5, 0.12), '#7a4326', 0, 0.66, 0], [drum(0.5, 0.5, 0.12), '#7a4326', 0, -0.66, 0]]);
export function crownModel() { const m = solidMesh(crown, 0.05); m.position.y = 3.7; return m; }
export function sandAbove() { const m = solidMesh(timer, 0.05); m.position.y = 3.5; m.scale.setScalar(0.55); return m; }
const bubble = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, vertexShader: 'varying vec3 n; varying vec3 e; void main(){ vec4 v = modelViewMatrix * vec4(position, 1.0); n = normalize(normalMatrix * normal); e = normalize(v.xyz); gl_Position = projectionMatrix * v; }', fragmentShader: 'varying vec3 n; varying vec3 e; void main(){ float rim = pow(1.0 - abs(dot(n, e)), 2.4); gl_FragColor = vec4(vec3(0.3, 0.95, 1.2) * (rim * 1.3 + 0.05), 1.0); }' });
/** Two seconds of not being touched, blown as a soap bubble. */
export function safeBubble() { const g = new THREE.Mesh(ball(1, 28, 20), bubble); g.scale.set(1.75, 1.75, 2.3); g.position.y = 1.15; return g; }
