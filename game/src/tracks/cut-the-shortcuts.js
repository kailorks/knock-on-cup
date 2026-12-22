// Looks for two places where the road doubles back near itself and cuts a lane between them.
// One is walled with standing tiles and looks like part of the fence. The other needs a slab dropped across its ditch.
import { loopGap, wrap } from '../kit/small-sums.js';
import { HALF_ROAD, VERGE } from './road-measures.js';
import { besideTheLine, measureTheLine } from './measure-the-line.js';
import { evenSteps } from './smooth-loop.js';

function lane(line, from, to, side) {
  const a = besideTheLine(line, from, side * (HALF_ROAD - 2.5)), b = besideTheLine(line, to, side * (HALF_ROAD - 2.5));
  const pull = Math.hypot(b.x - a.x, b.z - a.z) * 0.5, points = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40, u = 1 - t, h0 = u * u * (1 + 2 * t), h1 = t * u * u, h2 = t * t * (3 - 2 * t), h3 = -t * t * u;
    points.push([h0 * a.x + h1 * a.tx * pull * 2 + h2 * b.x + h3 * b.tx * pull * 2, h0 * a.z + h1 * a.tz * pull * 2 + h2 * b.z + h3 * b.tz * pull * 2]);
  }
  return measureTheLine(evenSteps(points, false), false);
}

/** How near the lane comes to road it should not touch, leaving out its own two mouths. */
function clearance(line, cut, from, to) {
  let near = Infinity;
  for (let i = 0; i < cut.n; i += 4) for (let j = 0; j < line.n; j += 4) {
    const s = j * line.step;
    if (Math.abs(loopGap(from, s, line.length)) < 46 || Math.abs(loopGap(to, s, line.length)) < 46) continue;
    near = Math.min(near, Math.hypot(cut.x[i] - line.x[j], cut.z[i] - line.z[j]));
  }
  return near;
}

const sharpest = (cut) => { let most = 0; for (let i = 6; i < cut.n - 6; i++) most = Math.max(most, Math.abs(cut.bend[i])); return most; };

export function cutTheShortcuts(line) {
  const found = [], L = line.length;
  for (let from = 40; from < L - 150; from += 9) for (let round = 90; round <= 330 && from + round < L - 70; round += 12) {
    const to = from + round, a = besideTheLine(line, from), b = besideTheLine(line, to), dx = b.x - a.x, dz = b.z - a.z, straight = Math.hypot(dx, dz);
    if (straight < 42 || straight > round * 0.66) continue;
    const side = Math.sign(dx * -a.tz + dz * a.tx);
    if ((dx * a.tx + dz * a.tz) / straight < 0.2 || (dx * b.tx + dz * b.tz) / straight < 0.2) continue;
    if (Math.sign(-dx * -b.tz - dz * b.tx) !== side) continue;
    const cut = lane(line, from, to, side), saved = round - cut.length;
    if (saved < 22 || sharpest(cut) > 1 / 15) continue;
    if (clearance(line, cut, from, to) < HALF_ROAD + VERGE + 5.5) continue;
    found.push({ from, to, round, side, line: cut, saved, score: Math.min(saved, 90) - sharpest(cut) * 400 - cut.length * 0.1 });
  }
  found.sort((a, b) => b.score - a.score);
  const chosen = [];
  for (const f of found) {
    const apart = (g) => { const gap = 34; return f.to + gap < g.from || g.to + gap < f.from; };
    const nested = (g) => (Math.abs(f.from - g.from) > 60 && Math.abs(f.to - g.to) > 60 && crossingFree(f.line, g.line));
    if (chosen.every((g) => apart(g) || nested(g))) chosen.push(f);
    if (chosen.length === 2) break;
  }
  return chosen.map((c) => ({ ...c, from: wrap(c.from, L), to: wrap(c.to, L) }));
}

function crossingFree(a, b) {
  for (let i = 0; i < a.n; i += 3) for (let j = 0; j < b.n; j += 3) if (Math.hypot(a.x[i] - b.x[j], a.z[i] - b.z[j]) < 14) return false;
  return true;
}
