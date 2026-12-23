// Dame Regina: a coach with gilt scrolls and a high buttoned back.
import { ring } from '../build-from-parts.js';
import { block, deck, egg, pair } from './bench.js';
export const royalCoach = ({ colour }) => [deck(1.3, 2.3, 0.4, colour, 0.48, -1.15), egg(colour, 0, 0.6, 1.2, 0.56, 0.4, 0.66), egg('#d8b04a', 0, 0.98, 1.34, 0.13, 0.2, 0.13), block(1.36, 1.02, 0.24, colour, 0, 0.6, -1.02, 0.26), ...[-0.36, 0, 0.36].flatMap((x) => [egg('#d8b04a', x, 1.62, -1.32, 0.13, 0.17, 0.1), egg('#d8b04a', x * 0.9, 1.16, -1.3, 0.06, 0.06, 0.05)]), ...pair((s) => [[ring(0.34, 0.08, 22), '#d8b04a', s * 0.76, 0.66, 0.42, 0, Math.PI / 2], [ring(0.26, 0.08, 22), '#d8b04a', s * 0.76, 0.62, -0.28, 0, Math.PI / 2], [ring(0.14, 0.06, 16), '#d8b04a', s * 0.76, 0.66, 0.42, 0, Math.PI / 2]])];
