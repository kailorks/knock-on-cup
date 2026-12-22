// Where across the road a rival wants to be: the racing line, a tile box, an apex tile worth clipping, or out from under a slab.
import { HALF_ROAD, SLAB_REACH } from '../tracks/road-measures.js';
import { clamp, loopGap } from '../kit/small-sums.js';
import { secondsToLand, wholeFall } from '../rules/the-run-falls-ahead.js';
import { whoWillBeUnder } from '../rules/the-last-slab-lands.js';

export function chooseALane(race, kart) {
  const L = race.track.length, mind = kart.mind;
  let lane = null;
  for (const run of race.runs) {
    const toTile = loopGap(kart.s, run.from, L);
    if (run.state === 'up' && toTile > 0 && toTile < 34) {
      if (mind.tileAsked !== run.index) {
        mind.tileAsked = run.index;
        const under = whoWillBeUnder(race, run, toTile / Math.max(10, kart.speed) + wholeFall(run, 0));
        const worth = kart.place > 1 && (run.opens ? kart.dice() < 0.35 : under && under !== kart && under.place < kart.place);
        mind.clip = worth && (mind.eager || kart.dice() < 0.3 + 0.55 * kart.racer.nerve * race.boldness) ? run.index : -1;
      }
      if (mind.clip === run.index) lane = run.side * (HALF_ROAD - 1.2);
      else lane = clamp(race.track.quick.sideAt(kart.s + 12) * run.side, -9, HALF_ROAD - 4) * run.side;
    }
    const toSlab = loopGap(kart.s, run.land, L);
    if (run.state === 'falling' && !run.opens && toSlab > -2 && toSlab < 60) {
      if (mind.sawFall !== run) { mind.sawFall = run; mind.dodges = kart.dice() < 0.14 + 0.18 * race.boldness; }
      const there = toSlab / Math.max(12, kart.speed);
      if (mind.dodges && Math.abs(there - secondsToLand(run)) < 0.7) lane = -run.side * (SLAB_REACH - HALF_ROAD + 1.4);
    } else if (mind.sawFall === run && run.state !== 'falling') mind.sawFall = null;
  }
  if (lane === null && !kart.item && !kart.drawing) for (const box of race.boxes) { const to = loopGap(kart.s, box.s, L); if (to > 2 && to < 42 && box.away <= 0 && box.lane === mind.boxLane) { lane = box.side; break; } }
  for (const thing of race.things) { const to = loopGap(kart.s, thing.s, L); if (thing.speed === 0 && to > 2 && to < 26 && Math.abs(thing.side - kart.side) < thing.reach + 0.6 && kart.wary > 0.45) lane = clamp(thing.side + (thing.side > 0 ? -1 : 1) * (thing.reach + 2.2), -6, 6); }
  const drift = mind.drift + Math.sin(race.clock * 0.35 + kart.id * 2.1) * 0.8;
  return (s) => clamp(lane ?? race.track.quick.sideAt(s) * 0.86 + drift, -HALF_ROAD + 1.2, HALF_ROAD - 1.2);
}
