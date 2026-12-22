// The order over the line, the gaps, and what your runs did to the others.
import { sayThePlace, sayTheTime } from '../hud/say-the-place.js';
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
export function theFinishCard(race, { cup = null, table = null, medal = '', fresh = [] } = {}) {
  const me = race.player, order = race.order, won = me.place === 1, second = order[1], alone = order.length === 1, gap = alone ? 0 : won ? (second.finished ? second.time : race.clock) - me.time : me.time - order[0].time;
  const guess = (k) => (k.finished ? k.time - order[0].time : race.clock - order[0].time + (race.laps * race.track.length - k.covered) / 31), line = (k, i) => `<li class="${k === me ? 'me' : ''}"><b>${i + 1}</b><i style="background:${k.racer.colour}"></i><span>${k === me ? 'YOU' : k.racer.name}</span><em>${i ? `+${guess(k).toFixed(2)}` : sayTheTime(k.time)}</em></li>`;
  const did = [[me.count.tips, 'run tipped', 'runs tipped'], [me.count.slabs, 'kart flattened', 'karts flattened'], [me.count.shortcuts, 'shortcut'], [me.count.drifts, 'drift boost'], [me.count.apexes, 'clean apex', 'clean apexes'], [me.count.passes, 'place gained', 'places gained']];
  return `<div class="finish-card ${won ? 'won' : ''}"><h2>${alone ? sayTheTime(me.best) : won ? 'YOU WIN' : `${sayThePlace(me.place)} HOME`}</h2><p>${alone ? `Best lap${medal ? `, ${medal} medal` : ''}` : won ? `by ${gap.toFixed(2)} s from ${second.racer.name}` : `${gap.toFixed(2)} s behind ${order[0].racer.name}`}</p>
    ${alone ? `<ol>${me.laps.map((t, i) => `<li><b>${i + 1}</b><i style="background:${me.racer.colour}"></i><span>Lap ${i + 1}</span><em>${sayTheTime(t)}</em></li>`).join('')}</ol>` : `<ol>${order.map(line).join('')}</ol>`}
    ${alone ? '' : `<ul>${did.map(([n, one, many]) => `<li><b>${n}</b>${plural(n, one, many).replace(/^\d+ /, '')}</li>`).join('')}</ul>`}
    ${fresh.map((f) => `<p class="new">${f}</p>`).join('')}
    ${cup ? `<div class="cup"><b>${cup.name}, round ${cup.round} of 3</b>${table.slice(0, 5).map(([key, points], i) => `<span class="${key === me.racer.key ? 'me' : ''}">${i + 1}. ${race.karts.find((k) => k.racer.key === key).racer.short} ${points}</span>`).join('')}</div>` : ''}
    <div class="play"><button class="big" data-after="next">${cup && cup.round < 3 ? 'Next round' : cup ? 'Finish the cup' : 'Race again'}</button><button data-after="menu">Back to the cupboard</button></div></div>`;
}
