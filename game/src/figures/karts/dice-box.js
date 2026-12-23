// Dot Sixpence: half a die with the lid off. The spots down the side say how fast.
import { drum } from '../build-from-parts.js';
import { pipSpots } from '../pips.js';
import { block, deck, pair } from './bench.js';
export const diceBox = ({ colour, trim }) => [deck(1.44, 1.9, 0.74, colour, 0.58, -1.2, 0, 0.24), deck(1.1, 0.9, 0.52, '#e8322e', 0.48, 0.72, 0, 0.24), block(1.4, 0.44, 0.3, colour, 0, 0.88, -1.02), ...pair((s) => pipSpots(5).map(([z, y]) => [drum(0.105, 0.105, 0.05, 14), trim, s * 0.725, 0.6 + y * 0.86, -0.26 + z * 1.7, 0, 0, Math.PI / 2])), ...pipSpots(2).map(([x, z]) => [drum(0.1, 0.1, 0.04, 14), '#ffffff', x * 1.3, 0.75, 1.2 + z * 0.8])];
