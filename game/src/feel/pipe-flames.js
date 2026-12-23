// The fire a boost makes: a white heart, a gold body, a ragged orange tail, all of it brighter than anything else in the picture.
import * as THREE from '../../vendor/three.module.min.js';
import { lathe } from '../figures/build-from-parts.js';
export const flameClock = { value: 0 };
const paint = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { clock: flameClock },
  vertexShader: 'varying float along; varying vec3 facing; varying vec3 seen; uniform float clock; void main(){ along = position.y; vec3 p = position; float w = sin(along * 9.0 - clock * 46.0) * 0.055 * along; p.x += w; p.z += cos(along * 7.0 - clock * 39.0) * 0.055 * along; vec4 v = modelViewMatrix * vec4(p, 1.0); seen = normalize(v.xyz); facing = normalize(normalMatrix * normal); gl_Position = projectionMatrix * v; }',
  fragmentShader: 'varying float along; varying vec3 facing; varying vec3 seen; void main(){ float heart = pow(abs(dot(facing, seen)), 1.4), t = along / 2.3; vec3 c = mix(vec3(1.9, 1.15, 0.12), vec3(1.5, 0.3, 0.0), smoothstep(0.0, 0.55, t + (1.0 - heart) * 0.35)); float lit = smoothstep(0.05, 0.35, heart * (1.0 - smoothstep(0.45, 1.0, t))); gl_FragColor = vec4(c * lit, lit); }',
});
const shape = lathe([[0.1, 0], [0.3, 0.3], [0.33, 0.7], [0.2, 1.5], [0.02, 2.3]], 16);
export function pipeFlame() { const hold = new THREE.Group(), fire = new THREE.Mesh(shape, paint); fire.rotation.x = -Math.PI / 2; hold.add(fire); return hold; }
