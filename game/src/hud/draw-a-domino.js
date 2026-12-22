// Dominoes for the dashboard, as pictures: halves with spots, any of them lit.
import { pipSpots } from '../figures/pips.js';
export const half = (n, { x = 0, y = 0, size = 60, colour = '#1d2033', radius = 0.1 } = {}) => pipSpots(n).map(([px, py]) => `<circle cx="${x + size * (0.5 + px)}" cy="${y + size * (0.5 - py)}" r="${size * radius}" fill="${colour}"/>`).join('');
/** Six sockets in two rows of three; the first `lit` of them glow. */
export function pipGauge(lit, colour) {
  let out = '';
  for (let i = 0; i < 6; i++) out += `<circle cx="${22 + (i % 3) * 36 + (i > 2 ? 0 : 0)}" cy="${i < 3 ? 24 : 62}" r="${i < lit ? 15 : 11}" fill="${i < lit ? colour : '#d9ceb0'}" stroke="${i < lit ? '#1d2033' : 'none'}" stroke-width="4"/>`;
  return `<svg viewBox="0 0 116 86">${out}</svg>`;
}
