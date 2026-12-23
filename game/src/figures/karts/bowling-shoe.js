// Kit Skittle: one bowling shoe, laced.
import { box } from '../build-from-parts.js';
import { block, deck, egg, pair } from './bench.js';
export const bowlingShoe = ({ colour, trim }) => [deck(1.36, 3.0, 0.2, '#fff6df', 0.3, -1.4, 0, 0.5), deck(1.26, 2.1, 0.44, colour, 0.56, -1.3, 0, 0.4), egg(trim, 0, 0.5, 1.1, 0.62, 0.5, 0.62), block(1.2, 0.66, 0.34, colour, 0, 0.62, -1.06, 0.14), block(0.5, 0.5, 0.1, '#e8322e', 0, 0.76, -1.27, 0.14), ...[0.42, 0.66, 0.9].map((z, i) => [box(0.74 - i * 0.1, 0.06, 0.09), '#e8322e', 0, 0.9 - i * 0.06, z]), ...pair((s) => [deck(0.1, 1.1, 0.24, '#e8322e', 0.58, -0.5, s * 0.64, 0.05)])];
