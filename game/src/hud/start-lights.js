// Five pips on a big domino come on one by one. When they all go green, go.
import { half } from './draw-a-domino.js';
import { lightsLit } from '../rules/start-lights-launch.js';
const spots = half(5, { size: 100, radius: 0.13, colour: '#000' }).match(/<circle[^>]*>/g);
export function startLights(race) {
  if (race.clock > 0.8) return '';
  const lit = lightsLit(race), green = race.clock >= 0;
  return `<svg viewBox="-4 -4 108 108"><rect x="-1" y="-1" width="102" height="102" rx="14" fill="#1d2033" stroke="#fff6df" stroke-width="5"/>${[0, 1, 3, 4, 2].map((spot, i) => spots[spot].replace('#000', green ? '#3dff8b' : i < lit ? '#ff3a2e' : '#454a66')).join('')}</svg><b>${green ? 'GO!' : lit < 5 ? `${lit} OF 5` : 'GREEN NEXT'}</b>`;
}
