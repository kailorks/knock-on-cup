// Rows of four tile boxes, on open road, clear of slabs and corners.
import { loopGap, wrap } from '../kit/small-sums.js';

export function setOutTileBoxes(line, runs) {
  const L = line.length, rows = Math.max(3, Math.round(L / 290)), out = [];
  for (let r = 0; r < rows; r++) {
    const want = L * ((r + 0.42) / rows);
    let best = want, least = Infinity;
    for (let d = -80; d <= 80; d += 4) {
      const s = wrap(want + d, L), i = Math.round(s / line.step) % line.n;
      const slab = Math.min(...runs.map((run) => Math.abs(loopGap(run.land, s, L)))), cost = Math.abs(line.bend[i]) * 900 + Math.abs(d) * 0.05 + (slab < 24 ? 60 : 0) + (Math.abs(loopGap(0, s, L)) < 50 ? 60 : 0);
      if (cost < least) { least = cost; best = s; }
    }
    for (const side of [-4.8, -1.6, 1.6, 4.8]) out.push({ s: best, side, row: r });
  }
  return out;
}
