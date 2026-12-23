// JACKS: three iron jacks left across the lane behind you.
import { throwThing } from './things-on-the-road.js';
export const jacks = {
  key: 'jacks', name: 'JACKS', colour: '#ffc400', says: 'Three spikes behind you, where the line is.',
  use(race, kart, double) { for (const row of double ? [0, 1] : [0]) for (const d of [-2.3, 0, 2.3]) throwThing(race, { kind: 'jacks', s: kart.s - 3.4 - row * 9, side: kart.side + d, speed: 0, by: kart, life: 14, reach: 1.25 }); },
  move() {},
  worthIt: (race, kart, ahead, bend, behind) => behind && behind.gap < 22,
};
