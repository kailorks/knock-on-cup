// Birdie Volant: a badminton racket on wheels, strings and all.
import { box, drum, ring } from '../build-from-parts.js';
import { block, deck, pair } from './bench.js';
export const racket = ({ colour }) => [deck(0.9, 2.0, 0.34, colour, 0.44, -1.3), [ring(0.72, 0.11, 30), colour, 0, 0.5, 1.02, Math.PI / 2, 0, 0, [0.95, 1.12, 1.2]], ...[-0.4, -0.2, 0, 0.2, 0.4].flatMap((k) => [[box(0.035, 0.035, 1.46 - Math.abs(k) * 0.9), '#ffffff', k, 0.52, 1.02], [box(1.24 - Math.abs(k) * 0.8, 0.035, 0.035), '#ffffff', 0, 0.52, 1.02 + k * 1.3]]), [drum(0.2, 0.2, 0.9, 12), '#e8322e', 0, 0.86, -1.3, Math.PI / 2 + 0.3], block(0.9, 0.5, 0.18, colour, 0, 0.66, -0.98, 0.3), ...pair((s) => [deck(0.34, 1.2, 0.26, '#ffffff', 0.48, -0.7, s * 0.66, 0.13)])];
