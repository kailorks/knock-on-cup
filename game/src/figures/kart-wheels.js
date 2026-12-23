// Fat rubber, a bright hub and five nuts, so you can see it turning.
import { drum, lathe } from './build-from-parts.js';
const dark = '#23263a', ACROSS = Math.PI / 2;
export const wheelParts = (trim) => [[lathe([[0.28, -0.24], [0.42, -0.24], [0.5, -0.15], [0.5, 0.15], [0.42, 0.24], [0.28, 0.24]], 22), dark, 0, 0, 0, 0, 0, ACROSS], [drum(0.3, 0.3, 0.4, 18), trim, 0, 0, 0, 0, 0, ACROSS], [drum(0.12, 0.12, 0.5, 12), '#c9d2e3', 0, 0, 0, 0, 0, ACROSS], ...[0, 1, 2, 3, 4].flatMap((i) => [-1, 1].map((s) => [drum(0.045, 0.045, 0.05, 8), dark, s * 0.2, Math.sin(i * 1.257) * 0.2, Math.cos(i * 1.257) * 0.2, 0, 0, ACROSS]))];
export const wheelSpots = [[-0.98, 0.48, 0.98, true], [0.98, 0.48, 0.98, true], [-1.0, 0.48, -0.95, false], [1.0, 0.48, -0.95, false]];
