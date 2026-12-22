// Bolder rivals cut through a dropped bridge, and break the tile wall when they have the boost for it.
import { loopGap } from '../kit/small-sums.js';
import { HALF_ROAD } from '../tracks/road-measures.js';
import { bridgeIsDown } from '../rules/shortcut-over-the-slab-bridge.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { clamp, turnBetween } from '../kit/small-sums.js';

export function takeTheShortcut(race, kart, input) {
  if (kart.lane) return false;
  for (const cut of race.shortcuts) {
    const to = loopGap(kart.s, cut.from, race.track.length);
    if (to > 26 || to < -26) { if (kart.mind.cutting === cut) kart.mind.cutting = null; continue; }
    if (kart.mind.cutAsked !== cut && to > 0) { kart.mind.cutAsked = cut; kart.mind.cutting = (cut.kind === 'wall' ? kart.boost > 0.9 && kart.dice() < 0.3 * race.boldness : bridgeIsDown(race, cut) && kart.dice() < 0.62) ? cut : null; }
    if (kart.mind.cutting !== cut) continue;
    if (cut.kind === 'bridge' && !bridgeIsDown(race, cut)) { kart.mind.cutting = null; continue; }
    const p = to > 0 ? besideTheLine(race.track.line, cut.from + 4, cut.side * (HALF_ROAD - 2.5)) : besideTheLine(cut.line, Math.max(0, -to) + 12, 0);
    const off = turnBetween(kart.course, Math.atan2(p.x - kart.x, p.z - kart.z));
    input.steer = clamp(-off * 3.4, -1, 1); input.drift = false; input.gas = true; input.brake = false;
    return true;
  }
  return false;
}
