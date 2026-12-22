// A two-colour sky, flat clouds, and on the horizon the rest of the cupboard: tall stacks of game boxes.
import * as THREE from '../../vendor/three.module.min.js';
import { seededDice } from '../kit/seeded-dice.js';
import { ball, box, weld } from '../figures/build-from-parts.js';
import { inkedCrowd, toon } from '../view/toon-paint.js';

export function skyOverTheTable(world) {
  const group = new THREE.Group(), dice = seededDice(world.name.length * 71 + 5);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1400, 24, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new THREE.Color(world.sky[0]) }, low: { value: new THREE.Color(world.sky[1]) } }, vertexShader: 'varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform vec3 top; uniform vec3 low; varying float h; void main(){ gl_FragColor = vec4(mix(low, top, smoothstep(0.02, 0.5, h)), 1.0); \n#include <colorspace_fragment>\n }' }));
  dome.renderOrder = -10; group.add(dome);
  const night = world.key === 'alley' || world.key === 'baize';
  if (!night) {
    const puff = weld([[ball(14, 12, 8), '#ffffff', 0, 0, 0], [ball(10, 12, 8), '#ffffff', 14, -2, 0], [ball(11, 12, 8), '#ffffff', -14, -2, 0], [ball(7, 10, 7), '#ffffff', 25, -4, 0], [box(52, 5, 14), '#ffffff', 0, -6, 0]]);
    const clouds = new THREE.InstancedMesh(puff, new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false }), 16), m = new THREE.Object3D();
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + dice() * 0.3, r = dice.between(620, 800); m.position.set(Math.sin(a) * r, dice.between(110, 260), Math.cos(a) * r); m.rotation.y = a; m.scale.set(dice.between(0.9, 2), dice.between(0.7, 1), 0.6); m.updateMatrix(); clouds.setMatrixAt(i, m.matrix); }
    clouds.frustumCulled = false; group.add(clouds);
  } else {
    const spots = new THREE.InstancedMesh(new THREE.OctahedronGeometry(3), new THREE.MeshBasicMaterial({ color: '#fff3c4', fog: false }), 120), m = new THREE.Object3D();
    for (let i = 0; i < 120; i++) { const a = dice() * 6.283, h = dice.between(0.16, 1.1); m.position.set(Math.sin(a) * Math.cos(h) * 1000, Math.sin(h) * 1000, Math.cos(a) * Math.cos(h) * 1000); m.scale.setScalar(dice.between(0.5, 1.5)); m.updateMatrix(); spots.setMatrixAt(i, m.matrix); }
    spots.frustumCulled = false; group.add(spots);
  }
  return group;
}

/** Stacks of boxed games, far off, where another table would have mountains. */
export function stackedGameBoxes(world) {
  const dice = seededDice(world.key.length * 131 + 7), list = [], around = 30;
  for (let i = 0; i < around; i++) { const a = (i / around) * Math.PI * 2 + dice() * 0.12, r = dice.between(330, 430); let y = -4; const high = Math.floor(dice.between(1, 5.4)); for (let k = 0; k < high; k++) { const h = dice.between(9, 20), w = dice.between(46, 74); list.push({ x: Math.sin(a) * r, y, z: Math.cos(a) * r, w, h, d: dice.between(40, 60), turn: a + dice.between(-0.25, 0.25), c: world.far[Math.floor(dice() * world.far.length)] }); y += h; } }
  const shape = weld([[box(1, 0.62, 1), '#ffffff', 0, 0.31, 0], [box(1.03, 0.36, 1.03), '#ffffff', 0, 0.82, 0], [box(0.5, 0.26, 1.05), '#fff3d6', 0, 0.82, 0]]);
  const crowd = inkedCrowd(shape, list.length, 0.006, toon({ vertexColors: true })), m = new THREE.Object3D();
  crowd.body.castShadow = false;
  list.forEach((b, i) => { m.position.set(b.x, b.y, b.z); m.rotation.set(0, b.turn, 0); m.scale.set(b.w, b.h, b.d); m.updateMatrix(); crowd.put(i, m.matrix); crowd.paint(i, new THREE.Color(b.c)); });
  crowd.done();
  return crowd.group;
}
