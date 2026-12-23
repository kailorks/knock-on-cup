// Rollo Rook: a little castle, battlements all round and a drawbridge for a nose.
import { box } from '../build-from-parts.js';
import { block, deck, pair } from './bench.js';
export const siegeTower = ({ colour, trim }) => [deck(1.42, 2.3, 0.6, colour, 0.5, -1.2, 0, 0.1), deck(1.2, 0.95, 0.2, trim, 0.42, 1.0, 0, 0.06), ...[-0.42, 0, 0.42].map((x) => [box(0.08, 0.06, 0.8), '#c9d2e3', x, 0.55, 1.5]), ...[-0.52, -0.17, 0.17, 0.52].map((x) => block(0.26, 0.3, 0.26, colour, x, 1.2, -1.05)), block(1.36, 0.6, 0.26, colour, 0, 0.72, -1.05), ...pair((s) => [-0.6, -0.15, 0.3, 0.75].map((z) => block(0.24, 0.26, 0.26, colour, s * 0.62, 0.78, z))), ...pair((s) => [[box(0.03, 0.28, 0.2), trim, s * 0.72, 0.52, -0.1], [box(0.03, 0.28, 0.2), trim, s * 0.72, 0.52, 0.5]])];
