// Stands the domino runs. Each starts at a tile on the inside of an apex and ends in a slab.
// The long run always ends on the finish straight, so a race can turn on its last two seconds.
import { loopGap, wrap } from '../kit/small-sums.js';
import { HALF_ROAD, SLAB_LONG, TILE_GAP } from './road-measures.js';

export const WAVE_SPEED = 76;     // metres a second, faster than any kart
export const SLAB_FALL = 1.0;     // seconds the last slab takes to come down
export const TIPPER_SPEED = 33;

const FINISH_SLAB = 64;           // metres before the line

/** How far ahead of the kart that tipped it a run lands, in metres. */
export const reachOf = (long) => long * (1 - TIPPER_SPEED / WAVE_SPEED) - TIPPER_SPEED * SLAB_FALL;
const longFor = (reach) => (reach + TIPPER_SPEED * SLAB_FALL) / (1 - TIPPER_SPEED / WAVE_SPEED);

function standOne(line, name, from, land, side, corner, opens) {
  const long = wrap(land - from, line.length) - SLAB_LONG / 2 - 1, count = Math.max(8, Math.round(long / TILE_GAP)), tiles = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    tiles.push({ s: wrap(from + (long * i) / count, line.length), side: side * (HALF_ROAD + 0.75 + 0.9 * t * t), tall: 1.5 + 5.2 * Math.pow(t, 1.7), wide: 0.95 + 1.9 * Math.pow(t, 1.7) });
  }
  return { name, from: wrap(from, line.length), land: wrap(land, line.length), side, long, reach: Math.max(6, Math.round(reachOf(long))), corner, opens, tiles };
}

export function placeTheRuns(line, corners, shortcuts) {
  const L = line.length, runs = [], keptClear = [];
  const mouths = shortcuts.flatMap((c) => [{ s: c.from, side: c.side, room: 24 }, { s: c.to, side: c.side, room: 24 }]);
  const clear = (from, long, side) => mouths.every((m) => m.side !== side || !(loopGap(from, m.s, L) > -m.room && loopGap(from, m.s, L) < long + m.room))
    && keptClear.every((r) => { const a = loopGap(from, r.from, L); return a > long + 26 || a < -(r.long + 26); });
  const keep = (run) => { runs.push(run); keptClear.push({ from: run.from, long: run.long }); };

  // 1. the long run, onto the finish straight
  const land = L - FINISH_SLAB, before = corners.filter((c) => land - c.apex > 74 && land - c.apex < 215).sort((a, b) => Math.abs(land - a.apex - 150) - Math.abs(land - b.apex - 150));
  const last = before.find((c) => clear(c.apex, land - c.apex, c.way)) ?? before[0];
  keep(standOne(line, 'LONG RUN', last ? last.apex : land - 140, land, last ? last.way : 1, last, null));

  // 2. the bridge run, which drops a slab across the ditch of the second shortcut
  const bridge = shortcuts[1] ?? null;
  if (bridge) {
    const near = corners.filter((c) => { const g = wrap(bridge.from - c.apex, L); return g > 46 && g < 170; }).sort((a, b) => wrap(bridge.from - b.apex, L) - wrap(bridge.from - a.apex, L)).find((c) => clear(c.apex, wrap(bridge.from - c.apex, L) - 30, bridge.side));
    const from = near ? near.apex : bridge.from - 84;
    const run = standOne(line, 'BRIDGE RUN', from, bridge.from + 2, bridge.side, near, bridge);
    run.reach = 0; keep(run);
  }

  // 3. short and middle runs wherever an apex has room after it
  for (const [name, reach] of [['MIDDLE RUN', 34], ['SHORT RUN', 17]]) {
    const long = longFor(reach);
    const spots = corners.filter((c) => c.apex > 60 && c.apex + long < L - 60 && clear(c.apex, long + 8, c.way)).sort((a, b) => a.radius - b.radius);
    if (spots.length) keep(standOne(line, name, spots[0].apex, spots[0].apex + long, spots[0].way, spots[0], null));
  }
  return runs.sort((a, b) => a.from - b.from).map((r, i) => ({ ...r, index: i }));
}
