// Drive through a tile box, wait a moment for it to turn over, and you are holding something.
import { loopGap } from '../kit/small-sums.js';
import { tellEveryone } from '../race/tell-everyone.js';
import { drawTheEnds } from './match-the-open-end.js';
import { drawAnItem } from './items-favour-the-back.js';

export const TURNS_OVER = 0.85;
export function driveThroughBoxes(race, dt) {
  for (const box of race.boxes) {
    if (box.away > 0) { box.away -= dt; continue; }
    for (const kart of race.karts) {
      if (kart.lane || kart.fly || Math.abs(loopGap(box.s, kart.s, race.track.length)) > 1.7 || Math.abs(box.side - kart.side) > 1.75) continue;
      box.away = 3.2;
      if (!kart.item && !kart.drawing) { kart.drawing = { t: TURNS_OVER, key: drawAnItem(kart.place, race.karts.length, kart.dice), ends: drawTheEnds(kart.dice) }; }
      tellEveryone(race, 'box', kart, { box });
      break;
    }
  }
}
export function turnTheTileOver(race, kart, dt) {
  if (!kart.drawing) return;
  kart.drawing.t -= dt;
  if (kart.drawing.t <= 0) { kart.item = kart.drawing.key; kart.ends = kart.drawing.ends; kart.drawing = null; kart.heldFor = 0; tellEveryone(race, 'item', kart, { key: kart.item }); }
}
