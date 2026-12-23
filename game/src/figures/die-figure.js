import { box, drum, tileShape } from './build-from-parts.js'; import { pipSpots } from './pips.js'; import { faceAt } from './face.js';
export function dieFigure(r) {
  const s = 1.15, parts = [[tileShape(s, s, s, 0.2), r.colour, 0, 0.16, 0], [box(0.8, 0.2, 0.8), '#e8322e', 0, 0.08, 0]], mid = 0.16 + s / 2, h = s / 2 + 0.01, spot = () => drum(0.11, 0.11, 0.03, 12);
  for (const [x, y] of pipSpots(5)) parts.push([spot(), r.trim, x * s, mid + y * s, -h, Math.PI / 2]);
  for (const [x, y] of pipSpots(6)) parts.push([spot(), r.trim, h, mid + y * s, x * s, 0, 0, Math.PI / 2], [spot(), r.trim, -h, mid + y * s, x * s, 0, 0, Math.PI / 2]);
  for (const [x, y] of pipSpots(3)) parts.push([spot(), r.trim, x * s, 0.16 + s + 0.01, y * s]);
  return [...parts, ...faceAt(mid + 0.1, h, 0.22, 0.15)];
}
