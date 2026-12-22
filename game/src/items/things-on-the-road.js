// Moves everything thrown or dropped, and finds out whom it meets.
import { loopGap, wrap } from '../kit/small-sums.js';
import { hitOnce, canBeHit } from '../rules/one-hit-one-spin.js';
import { tipTheRun } from '../rules/the-run-falls-ahead.js';
import { HALF_ROAD } from '../tracks/road-measures.js';
import { tellEveryone } from '../race/tell-everyone.js';
import { eightItems } from './eight-items.js';

let serial = 0;
export function throwThing(race, thing) { thing.id = ++serial; thing.age = 0; thing.s = wrap(thing.s, race.track.length); race.things.push(thing); return thing; }

export function moveTheThings(race, dt) {
  const L = race.track.length;
  for (const thing of race.things) {
    const was = thing.s;
    thing.age += dt; eightItems[thing.kind].move(race, thing, dt); thing.s = wrap(thing.s, L);
    if (thing.age > thing.life) thing.gone = true;
    if (thing.kind === 'marble') for (const run of race.runs) { const a = loopGap(run.from, was, L), b = loopGap(run.from, thing.s, L); if (a < 0 && b >= 0 && b < 9 && thing.side * run.side > HALF_ROAD - 2.6) tipTheRun(race, run, 0, thing.by); }
    for (const kart of race.karts) {
      if (thing.gone || kart.lane || kart.fly || (kart === thing.by && thing.age < 0.8)) continue;
      if (Math.abs(loopGap(thing.s, kart.s, L)) > 1.9 || Math.abs(thing.side - kart.side) > thing.reach) continue;
      if (kart.king > 0 || canBeHit(kart)) { thing.gone = true; if (!hitOnce(race, kart, eightItems[thing.kind].name, thing.by)) tellEveryone(race, 'shrugged', kart, { thing }); }
    }
  }
  if (race.things.some((t) => t.gone)) race.things = race.things.filter((t) => !t.gone);
}
