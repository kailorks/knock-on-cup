// Finds the nearest place on a line, starting from where the kart was a moment ago.
export function whereOnTheLine(line, x, z, hint = -1) {
  const { n, closed } = line;
  let best = -1, far = Infinity;
  const look = (i) => { const dx = x - line.x[i], dz = z - line.z[i], d = dx * dx + dz * dz; if (d < far) { far = d; best = i; } };
  if (hint < 0) for (let i = 0; i < n; i++) look(i);
  else for (let k = -14; k <= 14; k++) { const i = hint + k; if (closed) look((i + n) % n); else if (i >= 0 && i < n) look(i); }
  const dx = x - line.x[best], dz = z - line.z[best];
  const along = dx * line.tx[best] + dz * line.tz[best], side = dx * -line.tz[best] + dz * line.tx[best];
  let s = best * line.step + along;
  if (closed) s = (s + line.length) % line.length; else s = Math.max(0, Math.min(line.length, s));
  return { index: best, s, side, away: Math.sqrt(far) };
}
