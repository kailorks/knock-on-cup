// Ada Glass: a crown cap, upside down, crimps and all.
import { ball, drum, lathe } from '../build-from-parts.js';
import { egg } from './bench.js';
export const bottleCap = ({ colour, trim }) => [[lathe([[0, 0.24], [0.8, 0.24], [1.0, 0.82], [0.92, 0.84], [0.74, 0.4], [0, 0.4]], 30), colour, 0, 0, 0, 0, 0, 0, [0.84, 1, 1.52]], ...Array.from({ length: 22 }, (_, i) => { const a = (i / 22) * Math.PI * 2; return [ball(0.115, 8, 6), i % 2 ? '#c9d2e3' : colour, Math.sin(a) * 0.84, 0.82, Math.cos(a) * 1.52]; }), [drum(0.5, 0.5, 0.06, 24), trim, 0, 0.45, 0.95], egg('#ff6fa8', 0, 0.62, 1.0, 0.24, 0.24, 0.24), egg('#2f9bff', 0, 1.0, -1.16, 0.26, 0.26, 0.26)];
