// The big things standing about on each board.
import { ball, box, cone, drum, lathe, ring, tileShape, weld } from './build-from-parts.js';
import { dieFigure } from './die-figure.js';
import { dominoTile } from './domino-tile.js';

const king = (c, t) => weld([[lathe([[0, 0], [1.5, 0], [1.5, 0.4], [1.0, 0.8], [0.62, 2.6], [0.6, 4.2], [1.2, 4.5], [1.2, 4.8], [0.7, 5.0], [1.05, 6.3], [0, 6.6]]), c], [box(0.28, 1.3, 0.28), t, 0, 7.1, 0], [box(0.95, 0.28, 0.28), t, 0, 7.25, 0]]);
const bishop = (c, t) => weld([[lathe([[0, 0], [1.4, 0], [1.4, 0.4], [0.9, 0.8], [0.5, 2.6], [0.5, 3.4], [1.0, 3.6], [1.0, 3.9], [0.55, 4.1], [0.85, 4.9], [0.6, 5.8], [0, 6.2]]), c], [ball(0.26), t, 0, 6.35, 0]]);
const hedge = (c, t) => weld([[drum(0.4, 0.5, 1.2, 8), t, 0, 0.6, 0], [ball(1.7, 12, 9), c, 0, 2.4, 0], [ball(1.2, 12, 9), c, 0, 4.4, 0]]);
const card = (face, mark) => weld([[tileShape(5, 7.4, 0.24, 0.5), '#ffffff', -1.75, 0, 0, 0, 0.0, 0.0], [box(3.9, 6.2, 0.26), face, -1.75, 3.7, 0], [cone(1.2, 1.5, 4), mark, -1.75, 4.4, 0, 0, 0, 0, [1, 1, 0.26]], [cone(1.2, 1.5, 4), mark, -1.75, 2.9, 0, Math.PI, 0, 0, [1, 1, 0.26]]]);
const cardHouse = (c) => weld([-1, 1].flatMap((s) => [[tileShape(4.6, 6.6, 0.2, 0.4), '#ffffff', 0, 0, s * 1.75, -s * 0.27], [box(3.5, 5.4, 0.22), c, 0, 3.15, s * 0.94, -s * 0.27]]).concat([[tileShape(4.6, 5, 0.2, 0.4), '#ffffff', 0, 6.45, -2.5, Math.PI / 2], ...[-1, 1].flatMap((s) => [[tileShape(3.8, 4.6, 0.2, 0.4), '#ffffff', 0, 6.6, s * 1.25, -s * 0.27], [box(2.8, 3.6, 0.22), c, 0, 8.8, s * 0.68, -s * 0.27]])]));
const glass = (c, t) => weld([[ball(2.3, 20, 14), c, 0, 2.1, 0], [ring(2.12, 0.34, 26), t, 0, 2.1, 0, 0.7, 0.5], [ring(2.12, 0.2, 26), '#ffffff', 0, 2.1, 0, 1.2, -0.6]]);
const piece = (c) => weld([[box(4.4, 4.4, 0.8), c, 0, 2.6, 0], [drum(0.95, 0.95, 0.8, 16), c, 0, 5.3, 0, Math.PI / 2], [drum(0.95, 0.95, 0.8, 16), c, 2.7, 2.6, 0, Math.PI / 2], [box(4.5, 0.25, 0.86), '#ffffff', 0, 0.55, 0]]);
const counters = (a, b, n) => weld(Array.from({ length: n }, (_, i) => [lathe([[0, 0], [1.7, 0], [1.85, 0.2], [1.85, 0.7], [1.7, 0.9], [0, 0.9]], 22), i % 2 ? b : a, (i % 3 - 1) * 0.14, i * 0.92, ((i * 2) % 3 - 1) * 0.12]));
const dieBlock = (c, t) => { const g = weld(dieFigure({ colour: c, trim: t }).slice(0, -4).filter((p, i) => i !== 1)); g.scale(3.2, 3.2, 3.2); return g; };
const cueBall = (c, s) => weld([[ball(2, 22, 16), c, 0, 1.95, 0], ...(s ? [[ring(1.86, 0.42, 26), '#ffffff', 0, 1.95, 0, 0.3, 0.4]] : [])]);
const chalk = () => weld([[box(2.2, 2.2, 2.2), '#2f7bff', 0, 1.1, 0], [drum(0.75, 0.75, 0.1), '#9cc7ff', 0, 2.22, 0]]);
const skittle = (c) => weld([[lathe([[0, 0], [1.0, 0], [1.5, 1.4], [1.42, 2.5], [0.72, 3.9], [0.64, 4.3], [0.95, 5.0], [0.85, 5.8], [0.4, 6.1], [0, 6.2]]), '#fff8ec'], [lathe([[0.86, 3.6], [0.92, 3.7], [0.76, 4.0]]), c], [lathe([[0.72, 4.2], [0.78, 4.3], [0.8, 4.55]]), c]]);
const bowl = (c) => weld([[ball(2.1, 20, 14), c, 0, 2, 0], ...[[-0.4, 0.5], [0.4, 0.5], [0, -0.2]].map(([x, y]) => [ball(0.26), '#1b1d2a', x, 2.6 + y, 1.92])]);
const pine = (c, s) => weld([[drum(0.4, 0.5, 1.4, 8), '#7a4326', 0, 0.7, 0], ...[0, 1, 2].flatMap((i) => [[cone(2.2 - i * 0.5, 2.3, 9), c, 0, 2.2 + i * 1.45, 0], [cone(1.35 - i * 0.32, 1.1, 9), s, 0, 2.95 + i * 1.45, 0]])]);
const domino = (a, b, c) => { const g = dominoTile(a, b, { thick: 0.42, body: c }); g.scale(3, 3, 3); return g; };

/** For each world: [shape, how many, size low, size high, how close to the road]. */
export const sceneryShapes = {
  downs: [[king('#fff6df', '#e8322e'), 9, 1, 1.7, 7], [bishop('#2f3452', '#ffcf1a'), 9, 1, 1.6, 6], [hedge('#3f9d46', '#7a4326'), 34, 0.7, 1.2, 4], [domino(5, 3), 8, 1, 1.6, 7]],
  cards: [[cardHouse('#c81d3a'), 12, 1, 1.9, 8], [cardHouse('#2b3a8c'), 8, 1, 1.7, 8], [card('#ffffff', '#c81d3a'), 14, 0.8, 1.4, 6], [dieBlock('#ffffff', '#c81d3a'), 9, 0.7, 1.2, 5]],
  quay: [[glass('#22b573', '#ffcf1a'), 14, 0.8, 1.9, 6], [glass('#ff6fa8', '#ffffff'), 13, 0.7, 1.6, 6], [glass('#ff9d2e', '#8f3ff0'), 12, 0.7, 1.5, 6], [counters('#fff3cf', '#1f6feb', 5), 9, 0.7, 1.2, 5]],
  jigsaw: [[piece('#22a35a'), 13, 0.7, 1.4, 6], [piece('#ff6fa8'), 11, 0.7, 1.3, 6], [piece('#2f9bff'), 11, 0.7, 1.4, 6], [hedge('#2fae57', '#7a4326'), 14, 0.7, 1.2, 5]],
  dunes: [[counters('#7a1f3d', '#fff3d6', 7), 14, 0.7, 1.3, 6], [dieBlock('#fff3d6', '#7a1f3d'), 12, 0.7, 1.5, 6], [counters('#43301f', '#f0c987', 4), 12, 0.8, 1.3, 5], [domino(6, 6), 6, 1, 1.5, 7]],
  baize: [[cueBall('#e8322e'), 13, 0.9, 1.5, 6], [cueBall('#ffcf1a', true), 11, 0.9, 1.5, 6], [cueBall('#2468e0', true), 10, 0.9, 1.4, 6], [cueBall('#23252f'), 6, 0.9, 1.6, 6], [chalk(), 10, 0.8, 1.5, 5]],
  snow: [[counters('#c81d3a', '#2b2f45', 6), 12, 0.8, 1.4, 6], [pine('#2d7f6e', '#ffffff'), 34, 0.8, 1.5, 4], [counters('#2b2f45', '#2b2f45', 3), 10, 0.8, 1.3, 5], [counters('#c81d3a', '#c81d3a', 3), 10, 0.8, 1.3, 5]],
  alley: [[skittle('#e8322e'), 26, 0.8, 1.6, 5], [skittle('#12b5b0'), 14, 0.8, 1.5, 5], [bowl('#8f3ff0'), 9, 0.8, 1.5, 6], [bowl('#12b5b0'), 8, 0.8, 1.3, 6]],
};
