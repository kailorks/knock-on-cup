import { lathe, ball } from './build-from-parts.js'; import { faceAt } from './face.js';
export const pawnFigure = (r) => [[lathe([[0, 0], [0.5, 0], [0.5, 0.12], [0.34, 0.24], [0.22, 0.6], [0.2, 0.72], [0.4, 0.78], [0.4, 0.88], [0.18, 0.94]]), r.colour], [lathe([[0.2, 0.7], [0.42, 0.77], [0.42, 0.9], [0.18, 0.95]]), r.trim], [ball(0.42, 18, 14), r.colour, 0, 1.24, 0], ...faceAt(1.28, 0.36)];
