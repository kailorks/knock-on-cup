// A clear two-colour sky with cut-out clouds by day, and stars by night. Nothing in it is ever out of focus.
import * as THREE from '../../vendor/three.module.min.js';
import { seededDice } from '../kit/seeded-dice.js';
import { ball, box, weld } from '../figures/build-from-parts.js';

function dome(world) {
  const paint = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { top: { value: new THREE.Color(world.sky[0]) }, low: { value: new THREE.Color(world.sky[1]) } }, vertexShader: 'varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: 'uniform vec3 top; uniform vec3 low; varying float h; void main(){ gl_FragColor = vec4(mix(low, top, smoothstep(0.0, 0.34, h)), 1.0); }' });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1400, 24, 16), paint); mesh.renderOrder = -10; return mesh;
}
function many(shape, colour, count, place) {
  const crowd = new THREE.InstancedMesh(shape, new THREE.MeshBasicMaterial({ color: colour, fog: false }), count), m = new THREE.Object3D(); crowd.frustumCulled = false;
  for (let i = 0; i < count; i++) { place(m, i); m.updateMatrix(); crowd.setMatrixAt(i, m.matrix); } return crowd;
}
const cloud = () => weld([[ball(14, 12, 8), '#ffffff', 0, 0, 0], [ball(10, 12, 8), '#ffffff', 14, -2, 0], [ball(11, 12, 8), '#ffffff', -14, -2, 0], [ball(7, 10, 7), '#ffffff', 25, -4, 0], [box(52, 5, 14), '#ffffff', 0, -6, 0]]);

export function skyOverTheTable(world) {
  const group = new THREE.Group(), dice = seededDice(world.name.length * 71 + 5); group.add(dome(world));
  if (world.room.night) group.add(many(new THREE.OctahedronGeometry(3), '#fff3c4', 120, (m) => { const a = dice() * 6.283, h = dice.between(0.16, 1.1); m.position.set(Math.sin(a) * Math.cos(h) * 1000, Math.sin(h) * 1000, Math.cos(a) * Math.cos(h) * 1000); m.scale.setScalar(dice.between(0.5, 1.5)); }));
  else group.add(many(cloud(), '#ffffff', 16, (m, i) => { const a = (i / 16) * Math.PI * 2 + dice() * 0.3, r = dice.between(620, 800); m.position.set(Math.sin(a) * r, dice.between(110, 260), Math.cos(a) * r); m.rotation.y = a; m.scale.set(dice.between(0.9, 2), dice.between(0.7, 1), 0.6); }));
  return group;
}
