// The end of a run. A slab flattens whoever is under it, then lies there as a ramp for everyone behind.
// It never covers the far lane, so a driver who sees it coming always has somewhere to go.
import { HALF_ROAD, SLAB_LONG, SLAB_REACH } from '../tracks/road-measures.js';
import { loopGap } from '../kit/small-sums.js';
import { tellEveryone } from '../race/tell-everyone.js';
import { hitOnce } from './one-hit-one-spin.js';
import { giveBoost } from './pips-become-boost.js';

export function isUnderSlab(race, run, s, side, spare = 0) {
  return Math.abs(loopGap(run.land, s, race.track.length)) < SLAB_LONG / 2 + 0.7 + spare && side * run.side > HALF_ROAD - SLAB_REACH - spare;
}
export function landTheSlab(race, run) {
  const caught = [];
  if (!run.opens) for (const kart of race.karts) if (!kart.lane && isUnderSlab(race, run, kart.s, kart.side) && hitOnce(race, kart, 'SLAB', run.by)) { kart.flat = 1.6; caught.push(kart); }
  if (run.by) { run.by.count.slabs += caught.filter((k) => k !== run.by).length; if (run.opens) run.by.count.bridges++; }
  tellEveryone(race, 'slab', run.by, { run, caught });
}
/** Who would be under it if the whole field held its speed from now until it lands. */
export function whoWillBeUnder(race, run, seconds) {
  if (run.opens) return null;
  let who = null, near = 6.5;
  for (const kart of race.karts) { if (kart.finished || kart.lane) continue; const miss = Math.abs(loopGap(run.land, kart.s + kart.speed * seconds, race.track.length)); if (miss < near) { near = miss; who = kart; } }
  return who;
}
export function rideOverFallenSlabs(race, kart) {
  if (kart.fly || kart.lane) return;
  for (const run of race.runs) {
    if (run.opens || run.state !== 'down' || run.t < 0.15 || !isUnderSlab(race, run, kart.s, kart.side)) continue;
    if (kart.hop <= 0) { kart.hop = 0.55; giveBoost(race, kart, 0.45, 'SLAB RAMP'); tellEveryone(race, 'ramp', kart); }
  }
}
