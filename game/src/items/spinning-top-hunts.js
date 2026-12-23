// SPINNING TOP: hums after the next kart ahead, and that kart hears it coming.
import { loopGap, clamp } from '../kit/small-sums.js';
import { throwThing } from './things-on-the-road.js';
export const spinningTop = {
  key: 'top', name: 'SPINNING TOP', colour: '#8f3ff0', says: 'Hunts the kart ahead. They can hear it.',
  use(race, kart, double) { for (const n of double ? [2, 3] : [2]) throwThing(race, { kind: 'top', s: kart.s + 3.5, side: kart.side + (n - 2) * 2, speed: 49, by: kart, life: 7, reach: 1.8, hunts: race.order[kart.place - n] ?? null }); },
  move(race, thing, dt) {
    thing.s += thing.speed * dt;
    if (thing.hunts && !thing.hunts.finished) { thing.side += clamp(thing.hunts.side - thing.side, -8.5 * dt, 8.5 * dt); if (loopGap(thing.hunts.s, thing.s, race.track.length) > 6) thing.hunts = null; }
  },
  worthIt: (race, kart, ahead) => kart.place > 1 && ahead && ahead.gap < 75,
};
