// Wild Bill: a playing card bent into a kart, bells on the corners.
import { box, cone } from '../build-from-parts.js';
import { block, deck, egg, pair } from './bench.js';
export const playingCard = ({ colour, trim }) => [deck(1.5, 3.1, 0.14, '#ffffff', 0.4, -1.45, 0, 0.2), deck(1.2, 2.7, 0.34, colour, 0.52, -1.25), deck(0.7, 0.8, 0.1, trim, 0.74, 0.76, 0, 0.1), [cone(0.3, 0.34, 4), '#ffffff', 0, 0.82, 1.32, -Math.PI / 2, 0, 0, [1, 1, 0.2]], [cone(0.3, 0.34, 4), '#ffffff', 0, 0.82, 0.99, Math.PI / 2, 0, 0, [1, 1, 0.2]], block(1.2, 0.86, 0.18, trim, 0, 0.6, -0.98, 0.3), ...pair((s) => [egg('#d8b04a', s * 0.62, 1.52, -1.24, 0.17, 0.17, 0.17), egg('#d8b04a', s * 0.6, 0.62, 1.58, 0.15, 0.15, 0.15), [box(0.12, 0.3, 1.3), trim, s * 0.66, 0.6, -0.1]])];
