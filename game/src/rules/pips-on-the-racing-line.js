// The racing line is printed on the road as pips. Run over them and they light; take most of a corner's pips and it pays on the way out.
import { loopGap } from '../kit/small-sums.js';
import { tellEveryone } from '../race/tell-everyone.js';
import { giveBoost } from './pips-become-boost.js';

export const PIP_WIDE = 1.45;      // metres either side of a pip that still light it
export const LINE_PAYS_FROM = 0.6; // of a corner's pips
export const linePays = (share) => (share < LINE_PAYS_FROM ? 0 : 0.2 + 0.35 * ((share - LINE_PAYS_FROM) / (1 - LINE_PAYS_FROM)));

/** Every pip on the lap in order, each knowing its corner. */
export function layThePips(track) {
  return track.linePips.flatMap(({ corner, spots }, set) => spots.map((p, i) => ({ ...p, corner, set, first: i === 0, last: i === spots.length - 1, of: spots.length, lit: -9 }))).sort((a, b) => a.s - b.s);
}
const nextAfter = (race, s) => { let best = 0, near = Infinity; race.linePips.forEach((p, i) => { const gap = loopGap(s, p.s, race.track.length); if (gap > 0 && gap < near) { near = gap; best = i; } }); return best; };

export function runOverThePips(race, kart) {
  if (!race.linePips.length) return;
  if (kart.lane || kart.fly) { kart.nextPip = null; return; }
  kart.nextPip ??= nextAfter(race, kart.s);
  for (let guard = 0; guard < 6; guard++) {
    const pip = race.linePips[kart.nextPip], past = loopGap(pip.s, kart.s, race.track.length);
    if (past > 24 || past < -160) { kart.nextPip = nextAfter(race, kart.s); kart.onLine = null; return; }
    if (past < 0) return;
    if (pip.first || kart.onLine?.set !== pip.set) kart.onLine = { set: pip.set, corner: pip.corner, hit: 0, of: pip.of, clean: pip.first };
    if (Math.abs(kart.side - pip.side) < PIP_WIDE && kart.spin <= 0) { kart.onLine.hit++; if (kart.isPlayer) { pip.lit = race.clock; tellEveryone(race, 'line-pip', kart, { hit: kart.onLine.hit }); } }
    if (pip.last && kart.onLine.clean) {
      const { hit, of, corner } = kart.onLine, seconds = linePays(hit / of);
      if (seconds > 0) { giveBoost(race, kart, seconds, 'ON THE LINE'); kart.count.lines++; kart.won.line += seconds; }
      kart.lastLine = { corner, hit, of, seconds, at: race.clock }; tellEveryone(race, 'line', kart, kart.lastLine);
    }
    kart.nextPip = (kart.nextPip + 1) % race.linePips.length;
  }
}
