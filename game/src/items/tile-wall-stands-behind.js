// TILE WALL: stands three tiles behind you. The next kart along finds out.
import { throwThing } from './things-on-the-road.js';
export const tileWall = {
  key: 'wall', name: 'TILE WALL', colour: '#f5efdd', says: 'Stands up behind you, two karts wide.',
  use(race, kart, double) { for (const d of double ? [-2.8, 2.8] : [0]) throwThing(race, { kind: 'wall', s: kart.s - 4, side: kart.side + d, speed: 0, by: kart, life: 8, reach: 2.7 }); },
  move() {},
  worthIt: (race, kart, ahead, bend, behind) => behind && behind.gap < 26,
};
