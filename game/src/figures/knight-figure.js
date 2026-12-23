import { lathe, ball, cone, drum } from './build-from-parts.js'; import { faceAt } from './face.js';
/** A chess knight turned on a lathe, then carved: arched neck, long nose, gold mane. */
export const knightFigure = (r) => [
  [lathe([[0, 0], [0.54, 0], [0.56, 0.1], [0.46, 0.22], [0.36, 0.3], [0.33, 0.42], [0, 0.44]], 22), r.trim], [drum(0.27, 0.4, 0.72, 18), r.colour, 0, 0.72, -0.06, -0.16], [ball(0.36, 20, 14), r.colour, 0, 1.18, -0.02],
  [drum(0.23, 0.35, 0.62, 18), r.colour, 0, 1.2, 0.34, 1.78], [ball(0.24, 18, 12), r.colour, 0, 1.12, 0.66], [ball(0.05), '#23263a', -0.11, 1.18, 0.86], [ball(0.05), '#23263a', 0.11, 1.18, 0.86],
  [cone(0.12, 0.38), r.colour, -0.17, 1.62, -0.06, -0.2], [cone(0.12, 0.38), r.colour, 0.17, 1.62, -0.06, -0.2], ...[0, 1, 2, 3, 4].map((i) => [ball(0.19 - i * 0.012, 16, 12), r.trim, 0, 1.6 - i * 0.22, -0.25 - i * 0.05]), ...faceAt(1.38, 0.36, 0.25, 0.13),
];
