// A tile stands on the inside of every corner. Clip it and you are paid; if it heads a run, the run goes over.
import { HALF_ROAD } from '../tracks/road-measures.js';
import { loopGap } from '../kit/small-sums.js';
import { tellEveryone } from '../race/tell-everyone.js';
import { giveBoost } from './pips-become-boost.js';
import { tipTheRun } from './the-run-falls-ahead.js';

export const CLIP_ROOM = 2.3; // metres in from the painted edge that still count

export const isClipping = (kart, side) => kart.side * side > HALF_ROAD - CLIP_ROOM;
const crossed = (race, kart, s) => { const now = loopGap(s, kart.s, race.track.length), was = loopGap(s, kart.wasS, race.track.length); return was < 0 && now >= 0 && now < 12; };

export function clipApexTiles(race, kart) {
  if (kart.lane || kart.fly || kart.spin > 0) return;
  for (const run of race.runs) if (crossed(race, kart, run.from) && isClipping(kart, run.side)) tipTheRun(race, run, 0, kart);
  for (const tile of race.apexTiles) {
    if (tile.away > 0 || !crossed(race, kart, tile.s) || !isClipping(kart, tile.side)) continue;
    tile.away = 5; kart.count.apexes++;
    if (kart.drift) kart.pips = Math.min(6, kart.pips + 1); else giveBoost(race, kart, 0.32, 'CLEAN APEX');
    tellEveryone(race, 'apex', kart, { corner: tile.corner });
  }
}
export function standApexTilesUp(race, dt) { for (const tile of race.apexTiles) if (tile.away > 0) tile.away -= dt; }
