// The yellow panel. It says what the dominoes are about to do, and to whom.
import { loopGap } from '../kit/small-sums.js';
import { secondsToLand, wholeFall } from '../rules/the-run-falls-ahead.js';
import { whoWillBeUnder } from '../rules/the-last-slab-lands.js';
import { lightsLit } from '../rules/start-lights-launch.js';
import { sayThePlace } from './say-the-place.js';

export function runHeadline(race) {
  const me = race.player, L = race.track.length;
  if (race.clock < 0) return { mood: 'calm', big: lightsLit(race) >= 5 ? 'FIVE LIT. GREEN IS NEXT' : `${lightsLit(race)} OF 5 LIT`, small: 'Press the throttle just before green for a perfect launch' };
  if (me.finished) return { mood: 'good', big: me.place === 1 ? 'YOU CROSSED IT FIRST' : `HOME IN ${sayThePlace(me.place)}`, small: `Runs tipped: ${me.count.tips}. Karts flattened: ${me.count.slabs}` };
  let falling = null;
  for (const run of race.runs) if (run.state === 'falling' && (run.by === me || (loopGap(me.s, run.land, L) > -4 && loopGap(me.s, run.land, L) < 90))) if (!falling || run.by === me) falling = run;
  if (falling) {
    const left = secondsToLand(falling), under = whoWillBeUnder(race, falling, left);
    if (falling.opens) return { mood: 'good', big: `BRIDGE DOWN IN ${left.toFixed(1)} S`, small: 'The shortcut over the ditch is about to open' };
    if (under === me) return { mood: 'bad', big: `SLAB IN ${left.toFixed(1)} S. GET OUT!`, small: `Swing ${falling.side > 0 ? 'left' : 'right'}: the far lane is always clear` };
    return { mood: 'hot', big: `SLAB IN ${left.toFixed(1)} S${under ? ` ON ${under.racer.short}` : ''}`, small: under ? `${falling.by === me ? 'You' : falling.by?.racer.name ?? 'Somebody'} tipped it. ${under.racer.name} is ${sayThePlace(under.place)}` : `${falling.by === me ? 'You' : falling.by?.racer.name ?? 'Somebody'} tipped it` };
  }
  let next = null, near = 130;
  for (const run of race.runs) { const to = loopGap(me.s, run.from, L); if (run.state === 'up' && to > 0 && to < near) { near = to; next = run; } }
  if (me.place === 1 && race.karts.length > 1) return { mood: 'calm', big: 'YOU LEAD. GOLD TILES LOCKED', small: 'Only a chaser can tip a run. Watch the verge behind you' };
  if (next) {
    const under = whoWillBeUnder(race, next, near / Math.max(12, me.speed) + wholeFall(next, 0)), which = next.side > 0 ? 'RIGHT' : 'LEFT';
    if (next.opens) return { mood: 'good', big: `CLIP THE GOLD TILE, ${which}, ${near.toFixed(0)} M`, small: 'This run drops a bridge into a shortcut' };
    return under && under !== me ? { mood: 'hot', big: `CLIP IT: LANDS ON ${under.racer.short}`, small: `Gold tile, ${which.toLowerCase()}, ${near.toFixed(0)} m. This run reaches ${next.reach} m ahead, to ${sayThePlace(under.place)}` } : { mood: 'calm', big: `GOLD TILE, ${which}, ${near.toFixed(0)} M`, small: `Reaches ${next.reach} m ahead. Nobody there yet` };
  }
  let corner = null; near = 400;
  for (const c of race.track.corners) { const to = loopGap(me.s, c.apex, L); if (to > 0 && to < near) { near = to; corner = c; } }
  return { mood: 'calm', big: corner ? corner.name.toUpperCase() : 'FLAT OUT', small: corner ? `${corner.way > 0 ? 'Right' : 'Left'} in ${near.toFixed(0)} m. Clip the green tile at the apex for a boost` : '' };
}
