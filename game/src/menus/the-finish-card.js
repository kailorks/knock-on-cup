// The place you came, where you came from, by how much, and what won it: all counted during the race.
import { sayThePlace, sayTheTime } from '../hud/say-the-place.js';
import { itemPicture } from '../hud/item-pictures.js';
import { half } from '../hud/draw-a-domino.js';

const pip = (n) => `<svg viewBox="0 0 60 60">${half(n, { size: 60, radius: 0.11 })}</svg>`, tile = (n, big, small, picture) => (n ? `<li><i>${picture}</i><b>${big}</b><span>${small}</span></li>` : '');
function howItWasWon({ count, won: gain }) {
  return [
    tile(count.slabs, `${count.slabs} FLATTENED`, 'by your slabs', itemPicture('wall')), tile(count.shortcuts, `-${gain.cut.toFixed(1)} S`, `${count.shortcuts} shortcut${count.shortcuts > 1 ? 's' : ''}`, pip(4)),
    tile(count.lines, `+${gain.line.toFixed(1)} S BOOST`, `${count.lines} pip lines`, pip(5)), tile(count.drifts, `+${gain.drift.toFixed(1)} S BOOST`, `${count.drifts} drifts`, pip(6)), tile(count.matches, `${count.matches} MATCHED`, 'counted double', itemPicture('dice')), tile(count.hits, `${count.hits} HIT`, 'one spin each', itemPicture('marble')),
  ].filter(Boolean).slice(0, 4).join('');
}
export function theFinishCard(race, { cup = null, table = null, medal = '', fresh = [] } = {}) {
  const me = race.player, order = race.order, won = me.place === 1, second = order[1], alone = order.length === 1, gap = alone ? 0 : won ? (second.finished ? second.time : race.clock) - me.time : me.time - order[0].time;
  const guess = (k) => (k.finished ? k.time - order[0].time : race.clock - order[0].time + (race.laps * race.track.length - k.covered) / 31), line = (k) => `<li class="${k === me ? 'me' : ''}"><b>${k.place}</b><i style="background:${k.racer.colour}"></i><span>${k === me ? 'YOU' : k.racer.name}</span><em>${k.place > 1 ? `+${guess(k).toFixed(2)}` : sayTheTime(k.time)}</em></li>`;
  const shown = [...order.slice(0, 5), ...(me.place > 5 ? [me] : [])];
  return `<div class="finish-card ${won ? 'won' : ''}"><h2>${alone ? sayTheTime(me.best) : me.worst > me.place ? `${sayThePlace(me.worst)} <u>to</u> ${sayThePlace(me.place)}` : sayThePlace(me.place)}</h2><p>${alone ? `Best lap${medal ? `, ${medal} medal` : ''}` : won ? `WON BY ${gap.toFixed(2)} S` : `${gap.toFixed(2)} S BEHIND ${order[0].racer.short}`}</p>
    ${alone ? `<ol>${me.laps.map((t, i) => `<li><b>${i + 1}</b><i style="background:${me.racer.colour}"></i><span>Lap ${i + 1}</span><em>${sayTheTime(t)}</em></li>`).join('')}</ol>` : `<ol>${shown.map(line).join('')}</ol><h3>${won ? 'HOW YOU WON' : 'WHAT YOU DID'}</h3><ul>${howItWasWon(me)}</ul>`}
    ${fresh.map((f) => `<p class="new">${f}</p>`).join('')}
    ${cup ? `<div class="cup"><b>${cup.name}, round ${cup.round} of 3</b>${table.slice(0, 5).map(([key, points], i) => `<span class="${key === me.racer.key ? 'me' : ''}">${i + 1}. ${race.karts.find((k) => k.racer.key === key).racer.short} ${points}</span>`).join('')}</div>` : ''}
    <div class="play"><button class="big" data-after="next">${cup && cup.round < 3 ? 'Next round' : cup ? 'Finish the cup' : 'Race again'}</button><button data-after="menu">Cupboard</button></div></div>`;
}
