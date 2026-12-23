// Sets the racing line of every corner in ivory pips, one each four metres, from the braking point to the way out.
import { wrap } from '../kit/small-sums.js';
const APART = 4.2;
export function pipsAlongTheLine(line, corners, quick) {
  const L = line.length, taken = new Set(), sets = [];
  for (const corner of corners) {
    const from = corner.from - 14, long = wrap(corner.to - corner.from, L) + 22, spots = [];
    for (let d = 0; d <= long; d += APART) { const s = wrap(from + d, L), cell = Math.round(s / APART); if (taken.has(cell)) continue; taken.add(cell); spots.push({ s, side: quick.sideAt(s) }); }
    if (spots.length >= 5) sets.push({ corner, spots });
  }
  return sets;
}
