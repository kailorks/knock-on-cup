// Puts the finish line two thirds of the way down the longest straight.
export function startOnTheLongStraight(loop, bend) {
  const n = loop.points.length, straight = (i) => Math.abs(bend[((i % n) + n) % n]) < 1 / 95;
  let best = 0, bestLong = 0;
  for (let i = 0; i < n; i++) { if (straight(i - 1) || !straight(i)) continue; let long = 0; while (long < n && straight(i + long)) long++; if (long > bestLong) { bestLong = long; best = i; } }
  const first = Math.round(best + bestLong * 0.66) % n;
  return { ...loop, points: loop.points.slice(first).concat(loop.points.slice(0, first)), straight: bestLong * loop.step };
}
