// Turns a dozen hand-placed points into a closed road sampled every metre or so.
const between = (a, b, c, d, t) => {
  const t2 = t * t, t3 = t2 * t;
  return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3);
};

function sampleFinely(points) {
  const out = [], n = points.length;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map((k) => points[(i + k + n) % n]);
    for (let j = 0; j < 60; j++) out.push([between(a[0], b[0], c[0], d[0], j / 60), between(a[1], b[1], c[1], d[1], j / 60)]);
  }
  return out;
}

/** Rounds off kinks a spline leaves, so every bend has a radius a kart can hold. */
function relax(points, rounds) {
  let p = points;
  for (let r = 0; r < rounds; r++) p = p.map((q, i) => { const a = p[(i + p.length - 1) % p.length], b = p[(i + 1) % p.length]; return [(a[0] + b[0] + 2 * q[0]) / 4, (a[1] + b[1] + 2 * q[1]) / 4]; });
  return p;
}

/** Goes on rounding, only where a bend is still tighter than a kart can hold. */
function openTightBends(points, radius) {
  let p = points;
  const n = p.length, tightAt = (i) => {
    const a = p[(i + n - 3) % n], b = p[i], c = p[(i + 3) % n], ux = b[0] - a[0], uz = b[1] - a[1], vx = c[0] - b[0], vz = c[1] - b[1];
    return Math.abs(Math.atan2(ux * vz - uz * vx, ux * vx + uz * vz)) / ((Math.hypot(ux, uz) + Math.hypot(vx, vz)) / 2) > 1 / radius;
  };
  for (let round = 0; round < 160; round++) {
    const soft = new Uint8Array(n); let any = false;
    for (let i = 0; i < n; i++) if (tightAt(i)) { any = true; for (let k = -8; k <= 8; k++) soft[(i + k + n) % n] = 1; }
    if (!any) break;
    p = p.map((q, i) => { if (!soft[i]) return q; const a = p[(i + n - 1) % n], b = p[(i + 1) % n]; return [(a[0] + b[0] + q[0]) / 3, (a[1] + b[1] + q[1]) / 3]; });
  }
  return p;
}

export function evenSteps(points, closed, step = 1) {
  const n = points.length, reach = [0], last = closed ? n : n - 1;
  for (let i = 0; i < last; i++) { const a = points[i], b = points[(i + 1) % n]; reach.push(reach[i] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
  const length = reach[last], count = Math.max(4, Math.round(length / step)), out = [];
  let at = 0;
  for (let i = 0; i < (closed ? count : count + 1); i++) {
    const want = (i / count) * length;
    while (at < last - 1 && reach[at + 1] < want) at++;
    const a = points[at], b = points[(at + 1) % n], t = (want - reach[at]) / (reach[at + 1] - reach[at] || 1);
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return { points: out, length, step: length / count };
}

export const smoothLoop = (handPoints) => evenSteps(openTightBends(relax(evenSteps(sampleFinely(handPoints), true, 2).points, 14), 22), true, 1);
