// Every piece looks where it is going.
import { ball } from './build-from-parts.js';
export const eyes = (y, z, apart = 0.17, size = 0.13) => [-1, 1].flatMap((s) => [[ball(size, 10, 8), '#ffffff', s * apart, y, z], [ball(size * 0.6, 8, 6), '#1b1d2a', s * apart, y, z + size * 0.62]]);
