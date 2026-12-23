// A domino: ivory, a bar across the middle, and spots on both faces.
import { box, disc, drum, tileShape, weld } from './build-from-parts.js';
import { pipSpots } from './pips.js';

/** `light` prints the spots flat, for tiles that stand in rows of dozens. One wide, two tall, standing on nought. `thick` is how deep it is. */
export function dominoTile(top, bottom, { thick = 0.4, body = '#fff6df', ink = '#23263a', faces = 2, light = false, edges = 0 } = {}) {
  const parts = [[tileShape(1, 2, thick, 0.13), body]];
  for (const side of faces === 2 ? [1, -1] : [1]) {
    const z = side * (thick / 2 + 0.004);
    parts.push([box(0.78, 0.045, 0.02), ink, 0, 1, z]);
    for (const [n, y] of [[top, 1.5], [bottom, 0.5]]) for (const [px, py] of pipSpots(n)) parts.push(light ? [disc(0.115, 20), ink, px, y + py, z + side * 0.016, 0, side > 0 ? 0 : Math.PI] : [drum(0.105, 0.105, 0.03, 12), ink, px, y + py, z, Math.PI / 2]);
  }
  for (let i = 0; i < edges; i++) for (const side of [-1, 1]) parts.push([disc(thick * 0.33, 20), ink, side * 0.504, 0.2 + (i * 1.6) / (edges - 1), 0, 0, (side * Math.PI) / 2, 0]); // pips down the edge too, so it is a domino from every side
  return weld(parts);
}
/** The bare block, to draw an ink line round. */
export const blankTile = (thick) => weld([[tileShape(1, 2, thick, 0.13), '#ffffff']]);
