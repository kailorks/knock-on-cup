// Otto Eight: the triangle from a pool table, still holding three balls.
import { ball, box } from '../build-from-parts.js';
import { block, deck, pair } from './bench.js';
export const rackedBalls = ({ colour }) => [deck(1.24, 2.2, 0.4, colour, 0.46, -1.2), block(1.1, 0.5, 0.2, colour, 0, 0.7, -1.0, 0.2), [box(1.7, 0.36, 0.17), '#a8562c', 0, 0.56, 0.36], ...pair((s) => [[box(0.17, 0.36, 1.66), '#a8562c', s * 0.46, 0.56, 1.06, 0, -s * 0.52], deck(0.36, 1.1, 0.34, '#a8562c', 0.5, -0.9, s * 0.78, 0.12)]), [ball(0.29), '#ffcf1a', -0.32, 0.72, 0.68], [ball(0.29), '#e8322e', 0.32, 0.72, 0.68], [ball(0.29), '#2468e0', 0, 0.72, 1.2]];
