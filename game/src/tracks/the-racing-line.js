// The quick way round: a string pulled tight inside the road, wide on the way in, close at the apex.
import { HALF_ROAD } from './road-measures.js';

export function theRacingLine(line) {
  const every = 4, m = Math.floor(line.n / every), room = HALF_ROAD - 1.5, off = new Float64Array(m);
  const px = new Float64Array(m), pz = new Float64Array(m);
  const put = (i) => { const j = i * every; px[i] = line.x[j] - line.tz[j] * off[i]; pz[i] = line.z[j] + line.tx[j] * off[i]; };
  for (let i = 0; i < m; i++) put(i);
  for (let round = 0; round < 260; round++) for (let i = 0; i < m; i++) {
    const a = (i + m - 1) % m, b = (i + 1) % m, a2 = (i + m - 3) % m, b2 = (i + 3) % m, j = i * every;
    const mx = (px[a] + px[b]) * 0.3 + (px[a2] + px[b2]) * 0.2, mz = (pz[a] + pz[b]) * 0.3 + (pz[a2] + pz[b2]) * 0.2;
    const pull = (mx - px[i]) * -line.tz[j] + (mz - pz[i]) * line.tx[j];
    off[i] = Math.max(-room, Math.min(room, off[i] + pull * 0.7)); put(i);
  }
  return { sideAt(s) { const f = (((s / line.step) % line.n) + line.n) % line.n / every, i = Math.floor(f) % m, t = f - Math.floor(f); return off[i] * (1 - t) + off[(i + 1) % m] * t; } };
}
