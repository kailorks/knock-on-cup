// Keeps the running order, and the gap in seconds to the karts either side.
import { tellEveryone } from '../race/tell-everyone.js';

export function workOutThePlaces(race) {
  const order = [...race.karts].sort((a, b) => (a.finished && b.finished ? a.time - b.time : a.finished ? -1 : b.finished ? 1 : b.covered - a.covered));
  order.forEach((kart, i) => { const place = i + 1; if (kart.place && place < kart.place && race.clock > 2) { kart.count.passes += kart.place - place; tellEveryone(race, 'pass', kart, { place }); } kart.place = place; if (!kart.finished) kart.worst = Math.max(kart.worst, place); });
  race.order = order;
}
export const gapBetween = (ahead, behind) => (ahead.finished && behind.finished ? behind.time - ahead.time : Math.max(0, (ahead.covered - behind.covered) / Math.max(18, behind.speed)));
