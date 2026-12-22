// Who is where, and by how much. The field stays close because nothing is hidden: there is no rubber band.
import { gapBetween } from '../rules/who-is-winning.js';
export function runningOrder(race, rows = 6) {
  const me = race.player, order = race.order, from = Math.max(0, Math.min(order.length - rows + 1, me.place - 4)), shown = [order[0], ...order.slice(Math.max(1, from), Math.max(1, from) + rows - 1)];
  return shown.map((k) => `<li class="${k === me ? 'me' : ''}"><b>${k.place}</b><i style="background:${k.racer.colour}"></i><span>${k === me ? 'YOU' : k.racer.short}</span><em>${race.clock < 0 ? '' : k.place === 1 ? 'LEADS' : `+${gapBetween(order[0], k).toFixed(1)}`}</em></li>`).join('');
}
export function spread(race) { const live = race.order; return gapBetween(live[0], live.at(-1)); }
