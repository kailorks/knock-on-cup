// A domino: ivory, a bar across the middle, and spots on both faces.
import { box, drum, tileShape, weld } from './build-from-parts.js';
import { pipSpots } from './pips.js';

/** One wide, two tall, standing on nought. `thick` is how deep it is. */
export function dominoTile(top, bottom, { thick = 0.4, body = '#fff6df', ink = '#23263a', faces = 2 } = {}) {
  const parts = [[tileShape(1, 2, thick, 0.13), body]];
  for (const side of faces === 2 ? [1, -1] : [1]) {
    const z = side * (thick / 2 + 0.004);
    parts.push([box(0.78, 0.045, 0.02), ink, 0, 1, z]);
    for (const [n, y] of [[top, 1.5], [bottom, 0.5]]) for (const [px, py] of pipSpots(n)) parts.push([drum(0.105, 0.105, 0.03, 12), ink, px, y + py, z, Math.PI / 2]);
  }
  return weld(parts);
}
