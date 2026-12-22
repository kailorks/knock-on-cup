// The kart under the piece: a painted tub, two side pods, a nose, two pipes and a domino for a number plate.
import { ball, box, drum, tileShape } from './build-from-parts.js';
import { pipSpots } from './pips.js';

const dark = '#23263a', metal = '#c9d2e3';
export function kartBody({ colour, trim, plate }) {
  const parts = [
    [tileShape(1.25, 2.5, 0.42, 0.3), colour, 0, 0.42, -1.2, Math.PI / 2],
    [tileShape(1.0, 0.7, 0.34, 0.2), trim, 0, 0.36, 1.05, Math.PI / 2],
    [box(1.75, 0.2, 0.22), dark, 0, 0.34, 1.72], [box(1.6, 0.2, 0.2), dark, 0, 0.36, -1.42],
    [box(0.42, 0.36, 1.05), trim, -0.78, 0.46, -0.05], [box(0.42, 0.36, 1.05), trim, 0.78, 0.46, -0.05],
    [box(1.1, 0.62, 0.2), colour, 0, 0.92, -0.86, 0.22],
    [drum(0.13, 0.13, 0.6), metal, -0.52, 0.62, -1.42, Math.PI / 2], [drum(0.13, 0.13, 0.6), metal, 0.52, 0.62, -1.42, Math.PI / 2],
    [drum(0.05, 0.05, 0.5), dark, 0, 0.86, 0.72, -0.7], [drum(0.24, 0.24, 0.06), dark, 0, 1.02, 0.6, 0.8],
    [ball(0.13), '#fff7c9', -0.42, 0.56, 1.66], [ball(0.13), '#fff7c9', 0.42, 0.56, 1.66],
    [tileShape(0.5, 1.0, 0.09, 0.08), '#fff6df', 0.5, 0.66, -1.66, 0, 0, Math.PI / 2], [box(0.035, 0.42, 0.02), dark, 0, 0.66, -1.715],
  ];
  plate.forEach((n, half) => { for (const [x, y] of pipSpots(n)) parts.push([drum(0.05, 0.05, 0.02, 10), dark, (half ? 0.25 : -0.25) + x * 0.5, 0.66 + y * 0.5, -1.715, Math.PI / 2]); });
  return parts;
}
export const wheelParts = (trim) => [[drum(0.44, 0.44, 0.4, 18), dark, 0, 0, 0, 0, 0, Math.PI / 2], [drum(0.24, 0.24, 0.43, 12), trim, 0, 0, 0, 0, 0, Math.PI / 2], [box(0.44, 0.1, 0.4), dark, 0, 0, 0]];
export const wheelSpots = [[-0.92, 0.44, 0.98, true], [0.92, 0.44, 0.98, true], [-0.95, 0.44, -0.95, false], [0.95, 0.44, -0.95, false]];
