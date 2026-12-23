// What shiny pieces reflect: a dim room, one tall window, a lamp overhead. Made once for each world, in code.
import * as THREE from '../../vendor/three.module.min.js';
export function windowLight(renderer, world) {
  const room = new THREE.Scene(), wall = new THREE.Mesh(new THREE.BoxGeometry(20, 12, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(world.room.wall).lerp(new THREE.Color('#ffffff'), 0.3).multiplyScalar(0.3), side: THREE.BackSide })); wall.position.y = 4; room.add(wall);
  const glow = (w, h, x, y, z, turn, tip, colour, power) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(colour).multiplyScalar(power), side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(tip, turn, 0); room.add(m); };
  for (const x of [-3.4, 0, 3.4]) glow(2.6, 5, x - 4, 5, -9.6, 0, 0, world.sun, 5);
  glow(5, 5, 1, 9.8, 1, 0, Math.PI / 2, world.sun, 3); glow(3, 6, 9.7, 4, 3, Math.PI / 2, 0, world.room.glow, 2.4); glow(3, 6, -9.7, 4, 5, Math.PI / 2, 0, world.shade, 1.6);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(world.ground[0]).multiplyScalar(0.28) })); floor.rotation.x = -Math.PI / 2; floor.position.y = -1.9; room.add(floor);
  const maker = new THREE.PMREMGenerator(renderer), light = maker.fromScene(room, 0.03).texture; maker.dispose(); return light;
}
