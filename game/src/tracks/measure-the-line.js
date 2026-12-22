// Gives a sampled line its directions, right-hand sides and bends (a positive bend turns right).
export function measureTheLine({ points, length, step }, closed) {
  const n = points.length, x = new Float64Array(n), z = new Float64Array(n), tx = new Float64Array(n), tz = new Float64Array(n), bend = new Float64Array(n);
  const at = (i) => (closed ? points[(i + n) % n] : points[Math.max(0, Math.min(n - 1, i))]);
  for (let i = 0; i < n; i++) {
    x[i] = points[i][0]; z[i] = points[i][1];
    const a = at(i - 1), b = at(i + 1), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    tx[i] = (b[0] - a[0]) / d; tz[i] = (b[1] - a[1]) / d;
  }
  const raw = new Float64Array(n), w = 4;
  for (let i = 0; i < n; i++) {
    const a = closed ? (i - w + n) % n : Math.max(0, i - w), b = closed ? (i + w) % n : Math.min(n - 1, i + w), m = (closed ? 2 * w : b - a) * step;
    raw[i] = ((tx[b] - tx[a]) * -tz[i] + (tz[b] - tz[a]) * tx[i]) / m;
  }
  for (let i = 0; i < n; i++) { let sum = 0; for (let k = -3; k <= 3; k++) sum += raw[closed ? (i + k + n) % n : Math.max(0, Math.min(n - 1, i + k))]; bend[i] = sum / 7; }
  return { n, length, step, closed, x, z, tx, tz, bend };
}

/** A point beside the line: `side` metres to the right of place `s`. */
export function besideTheLine(line, s, side = 0) {
  const f = s / line.step, whole = Math.floor(f), t = f - whole, n = line.n;
  const i = line.closed ? ((whole % n) + n) % n : Math.max(0, Math.min(n - 1, whole)), j = line.closed ? (i + 1) % n : Math.min(n - 1, i + 1);
  const tx = line.tx[i] + (line.tx[j] - line.tx[i]) * t, tz = line.tz[i] + (line.tz[j] - line.tz[i]) * t, m = Math.hypot(tx, tz) || 1;
  const px = line.x[i] + (line.x[j] - line.x[i]) * t, pz = line.z[i] + (line.z[j] - line.z[i]) * t;
  return { x: px - (tz / m) * side, z: pz + (tx / m) * side, tx: tx / m, tz: tz / m, course: Math.atan2(tx, tz) };
}
