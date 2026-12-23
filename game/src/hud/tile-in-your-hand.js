// The item you hold is a domino. Its two ends are shown beside the end that lies open on the table, so you can see a match coming.
import { eightItems } from '../items/eight-items.js';
import { tileMatches } from '../items/match-the-open-end.js';
import { loopGap } from '../kit/small-sums.js';
import { half } from './draw-a-domino.js';
import { itemPicture } from './item-pictures.js';
const nextBox = (race, kart) => { const gap = Math.min(...race.boxes.map((b) => { const g = loopGap(kart.s, b.s, race.track.length); return g > 0 ? g : Infinity; })); return gap < 400 ? `BOXES IN ${Math.round(gap / 5) * 5} M` : 'NO TILE'; };
const EMPTY = '<svg viewBox="0 0 100 100" class="none"><rect x="14" y="14" width="72" height="72" rx="14" fill="none" stroke="#b9a87e" stroke-width="7" stroke-dasharray="13 10"/><text x="50" y="70" text-anchor="middle" font-family="Passion One" font-weight="900" font-size="58" fill="#b9a87e">?</text></svg>';
const end = (n, lit) => `<svg viewBox="0 0 60 60" class="end ${lit ? 'lit' : ''}">${n ? half(n, { size: 60, radius: 0.105, colour: lit ? '#ffffff' : '#1d2033' }) : ''}</svg>`;
export function tileInYourHand(race, kart) {
  const turning = Boolean(kart.drawing), key = kart.item ?? (turning ? Object.keys(eightItems)[Math.floor(race.clock * 14) % 8] : null), ends = kart.item ? kart.ends : [0, 0], match = Boolean(kart.item) && tileMatches(race, kart);
  return {
    mood: match ? 'match' : kart.item ? 'full' : turning ? 'turning' : '',
    picture: `<div class="art">${key ? itemPicture(key) : EMPTY}</div><div class="ends">${ends.map((n) => end(n, match && (n === race.openEnd || race.house.everyTileMatches))).join('')}</div>`,
    name: kart.item ? (match ? `${eightItems[key].name} ×2` : eightItems[key].name) : turning ? 'TURNING' : nextBox(race, kart),
    open: end(race.openEnd, false), says: match ? 'MATCH! PRESS E' : 'OPEN END',
  };
}
