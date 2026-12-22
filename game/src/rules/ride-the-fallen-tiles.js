// Fallen tiles lie flat along the verge. Run your wheels down them and they rattle you faster.
import { HALF_ROAD, TILE_GAP } from '../tracks/road-measures.js';
import { loopGap } from '../kit/small-sums.js';
import { tileLean, tipTheRun } from './the-run-falls-ahead.js';

export function rideTheFallenTiles(race, kart, dt) {
  kart.rattle = Math.max(0, kart.rattle - dt * 4);
  if (kart.lane || kart.fly || kart.spin > 0) return;
  for (const run of race.runs) {
    const along = loopGap(run.from, kart.s, race.track.length);
    if (along < 2 || along > run.long || kart.side * run.side < HALF_ROAD - 1.1) continue;
    const i = Math.min(run.tiles.length - 1, Math.floor(along / TILE_GAP));
    if (run.state === 'up') { if (kart.side * run.side > HALF_ROAD - 0.2) tipTheRun(race, run, i, kart); }
    else if (tileLean(run, i) > 0.9) { kart.rattle = 1; if (kart.drift) kart.pips = Math.min(6, kart.pips + dt * 1.4); }
  }
}
