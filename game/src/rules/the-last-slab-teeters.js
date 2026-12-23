// The last slab is slow to make up its mind. It teeters for up to six tenths of a second, and goes over when somebody is about to pass under it.
import { loopGap } from '../kit/small-sums.js';
import { SLAB_FALL } from '../tracks/place-the-runs.js';

export const TEETERS = 0.6;
export function letItTeeter(race, run) {
  if (run.opens || run.teetered || run.t < run.landsAt - SLAB_FALL) return;
  run.teetered = true; let best = null;
  for (const kart of race.karts) {
    if (kart === run.by || kart.finished || kart.lane || kart.fly || kart.safe > SLAB_FALL || kart.speed < 12) continue;
    const wait = loopGap(kart.s, run.land, race.track.length) / kart.speed - SLAB_FALL; // how long it must wait to catch this one square
    if (wait > -0.08 && wait < TEETERS && (!best || kart.place < best.place)) best = { place: kart.place, wait: Math.max(0, wait) };
  }
  if (best) run.landsAt += best.wait;
}
