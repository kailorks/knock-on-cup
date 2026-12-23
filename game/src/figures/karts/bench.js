// The workbench every kart is built on: a few shapes with their places worked out, and the parts no kart does without.
import { ball, box, drum, tileShape } from '../build-from-parts.js';
import { pipSpots } from '../pips.js';
const FLAT = Math.PI / 2, dark = '#23263a', metal = '#c9d2e3';
/** A rounded board lying down: middle at x, y; back edge at z. */
export const deck = (wide, long, thick, paint, y, z, x = 0, round = 0.26) => [tileShape(wide, long, thick, Math.min(round, wide / 2.1)), paint, x, y, z, FLAT];
export const block = (wide, high, deep, paint, x, y, z, tip = 0, turn = 0, roll = 0) => [tileShape(wide, high, deep, Math.min(wide, high) * 0.2), paint, x, y, z, tip, turn, roll];
export const egg = (paint, x, y, z, wide, high, long) => [ball(1, 18, 12), paint, x, y, z, 0, 0, 0, [wide, high, long]];
export const wheelAcross = (r, wide, paint, x, y, z, sides = 24) => [drum(r, r, wide, sides), paint, x, y, z, 0, 0, FLAT];
export const pair = (make) => [-1, 1].flatMap((side) => make(side));
export function runningGear({ plate, trim }) {
  return [
    [box(2.0, 0.13, 0.13), metal, 0, 0.44, 0.98], [box(2.0, 0.13, 0.13), metal, 0, 0.44, -0.95],
    deck(1.7, 0.24, 0.2, dark, 0.32, 1.6, 0, 0.1), deck(1.6, 0.24, 0.2, dark, 0.34, -1.56, 0, 0.1),
    ...pair((s) => [[drum(0.15, 0.13, 0.62), metal, s * 0.54, 0.64, -1.46, FLAT], [ball(0.16), '#fff7c9', s * 0.5, 0.5, 1.72], egg('#ffffff', s * 0.25, 1.2, 0.56, 0.15, 0.13, 0.15)]),
    [drum(0.045, 0.045, 0.6), dark, 0, 0.95, 0.72, -0.7], [drum(0.27, 0.27, 0.07), dark, 0, 1.13, 0.6, 0.8],
    [tileShape(0.56, 1.12, 0.1, 0.09), '#fff6df', 0.56, 0.62, -1.7, 0, 0, FLAT], [box(0.04, 0.46, 0.02), dark, 0, 0.62, -1.76],
    ...plate.flatMap((n, half) => pipSpots(n).map(([x, y]) => [drum(0.062, 0.062, 0.02, 12), dark, (half ? 0.28 : -0.28) + x * 0.56, 0.62 + y * 0.56, -1.76, FLAT])), [box(0.01, 0.01, 0.01), trim],
  ];
}
