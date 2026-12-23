// MARBLE: rolls up the road, bounces off the edges, and will tip a run if it finds one.
import { HALF_ROAD } from '../tracks/road-measures.js';
import { throwThing } from './things-on-the-road.js';
export const marble = {
  key: 'marble', name: 'MARBLE', colour: '#2f7bff', says: 'Rolls ahead. Bounces. Tips runs from afar.',
  use(race, kart, double) { for (const fan of double ? [-1, 0, 1] : [0]) throwThing(race, { kind: 'marble', s: kart.s + 3.5, side: kart.side + fan, speed: 60, across: Math.sin(kart.slide ?? 0) * 12 + fan * 5, by: kart, life: 4.2, reach: 1.9 }); },
  move(race, thing, dt) { thing.s += thing.speed * dt; thing.side += thing.across * dt; if (Math.abs(thing.side) > HALF_ROAD - 0.6) { thing.side = Math.sign(thing.side) * (HALF_ROAD - 0.6); thing.across *= -1; } },
  worthIt: (race, kart, ahead) => ahead && ahead.gap < 45 && Math.abs(ahead.kart.side - kart.side) < 2,
};
