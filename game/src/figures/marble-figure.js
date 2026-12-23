import { ball, ring, drum } from './build-from-parts.js'; import { faceAt } from './face.js';
export const marbleFigure = (r) => [[ball(0.64, 22, 16), r.colour, 0, 0.72, 0], [ring(0.6, 0.075, 26), r.trim, 0, 0.72, 0, 0.5, 0.7, 0], [ring(0.6, 0.075, 26), '#ffcf1a', 0, 0.72, 0, 0.9, -0.5, 0], [drum(0.42, 0.52, 0.16), r.trim, 0, 0.08, 0], ...faceAt(0.88, 0.58, 0.2, 0.15)];
