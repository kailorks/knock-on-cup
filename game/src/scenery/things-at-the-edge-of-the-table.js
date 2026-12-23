// Where another racer would have mountains: a ring of enormous household things, just past the board.
import * as THREE from '../../vendor/three.module.min.js';
import { seededDice } from '../kit/seeded-dice.js';
import { books, giantDie, lampBulb, mug, oneGame, potOfPencils, pottedPlant, readingLamp, stackOfGames } from '../figures/things-on-a-table.js';
import { lacquer } from '../look/lacquer-paint.js';

export function thingsAtTheEdgeOfTheTable(world) {
  const group = new THREE.Group(), dice = seededDice(world.key.length * 131 + 7), [a, b, c, d] = world.far, around = 15;
  const shapes = [stackOfGames(a, b, c), potOfPencils(world.banner), oneGame(b, '#fff3d6'), mug(d, '#fff3d6'), books(c, a, b), giantDie('#fff6e2', '#23263a'), readingLamp(world.banner), stackOfGames(d, c, a), pottedPlant()], bulb = lampBulb();
  for (let i = 0; i < around; i++) {
    const turn = (i / around) * Math.PI * 2 + dice() * 0.14, r = dice.between(330, 390), kind = (i * 4 + world.key.length) % shapes.length, piece = new THREE.Mesh(shapes[kind], lacquer), size = dice.between(1.0, 1.45);
    piece.position.set(Math.sin(turn) * r, -5, Math.cos(turn) * r); piece.rotation.y = turn + dice.between(-0.5, 0.5); piece.scale.setScalar(size); group.add(piece);
    if (kind === 6) { const light = new THREE.Mesh(bulb, new THREE.MeshBasicMaterial({ color: new THREE.Color(world.room.glow).multiplyScalar(world.room.night ? 4 : 1.8), fog: false })); light.position.copy(piece.position); light.scale.copy(piece.scale); group.add(light); }
  }
  return group;
}
