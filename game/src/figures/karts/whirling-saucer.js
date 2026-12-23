// Tilda Whirl: a saucer, striped like a humming top.
import { lathe } from '../build-from-parts.js';
import { egg } from './bench.js';
export const whirlingSaucer = ({ colour, trim }) => [[lathe([[0, 0.2], [0.5, 0.22], [1.0, 0.5]], 30), colour, 0, 0, 0.06, 0, 0, 0, [0.86, 1, 1.5]], [lathe([[1.0, 0.5], [1.06, 0.6], [1.0, 0.7]], 30), trim, 0, 0, 0.06, 0, 0, 0, [0.86, 1, 1.5]], [lathe([[1.0, 0.7], [0.72, 0.84], [0, 0.86]], 30), '#e8322e', 0, 0, 0.06, 0, 0, 0, [0.86, 1, 1.5]], [lathe([[0.72, 0.84], [0.5, 0.92], [0, 0.92]], 30), colour, 0, 0, 0.06, 0, 0, 0, [0.86, 1, 1.5]], egg(trim, 0, 0.94, 1.05, 0.14, 0.2, 0.14), egg('#e8322e', 0, 1.1, -1.06, 0.36, 0.34, 0.16)];
