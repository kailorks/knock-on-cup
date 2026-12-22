// What each item looks like out on the road. Every one has its own colour and its own outline.
import { ball, box, drum, lathe, ring, star, weld } from './build-from-parts.js';
import { dominoTile } from './domino-tile.js';
export const itemModels = {
  marble: () => weld([[ball(0.95, 22, 16), '#2f7bff', 0, 0.95, 0], [ring(0.9, 0.13, 26), '#ffffff', 0, 0.95, 0, 0.6, 0.6], [ring(0.9, 0.1, 26), '#ffcf1a', 0, 0.95, 0, 1.2, -0.4]]),
  top: () => weld([[lathe([[0, 0], [0.12, 0.04], [0.34, 0.45], [1.0, 1.05]]), '#ffcf1a'], [lathe([[1.0, 1.05], [1.06, 1.2], [0.95, 1.38]]), '#ffffff'], [lathe([[0.95, 1.38], [0.45, 1.75], [0.14, 1.85]]), '#8f3ff0'], [drum(0.12, 0.12, 0.6), '#ffcf1a', 0, 2.1, 0], [ball(0.2), '#e8322e', 0, 2.45, 0]]),
  jacks: () => weld([[0, 0], [Math.PI / 2, 0], [0, Math.PI / 2]].flatMap(([x, z]) => [[drum(0.11, 0.11, 1.5), '#ffc400', 0, 0.62, 0, x + 0.4, 0, z + 0.4]]).concat([[ball(0.24), '#e8322e', 0, 0.62, 0]])),
  wall: () => { const g = dominoTile(6, 5, { thick: 0.42 }); g.scale(1.7, 1.25, 1.3); return g; },
};
export const boxModel = () => weld([[box(0.01, 0.01, 0.01), '#fff'], ...boxTile()]);
function boxTile() {
  const purple = '#8a2be2', gold = '#ffd23f';
  return [[box(1.5, 1.9, 0.55), purple, 0, 0, 0], [box(1.62, 0.2, 0.67), gold, 0, 0.95, 0], [box(1.62, 0.2, 0.67), gold, 0, -0.95, 0], [box(0.2, 1.9, 0.67), gold, 0.76, 0, 0], [box(0.2, 1.9, 0.67), gold, -0.76, 0, 0], [star(0.62, 0.28, 0.7), '#ffffff', 0, 0, 0]];
}
