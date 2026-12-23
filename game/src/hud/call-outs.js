// Short words in the middle of the screen, one at a time, gone in a second.
import { secondsToLand } from '../rules/the-run-falls-ahead.js';
import { eightItems } from '../items/eight-items.js';
const yourSlabIsFalling = (race) => race.runs.some((run) => run.by === race.player && run.state === 'falling' && !run.opens && secondsToLand(run) < 1.2); // look at that, not at words
export function callOuts(place) {
  let left = 0;
  const say = (big, small = '', mood = '', seconds = 1.25) => { place.innerHTML = `<b>${big}</b>${small ? `<span>${small}</span>` : ''}`; place.className = `show ${mood}`; left = seconds; };
  const read = {
    go: () => say('GO!', '', 'good', 0.9), launch: (n) => say(n.grade, n.grade === 'WHEELSPIN' ? 'too early on the throttle' : '+0.9 s boost', n.grade === 'WHEELSPIN' ? 'bad' : 'good'),
    apex: (n) => say('CLEAN APEX', n.corner.name, 'good', 0.8), tipped: (n) => say('RUN TIPPED', n.run.opens ? 'bridge ahead' : `lands ${n.run.reach} m in front of you`, 'hot'),
    spun: (n) => say('SPUN ONCE', `${n.cause}${n.by && n.by !== n.kart ? ` from ${n.by.racer.name}` : ''}. Safe for 2 seconds`, 'bad', 1.6), wall: (n) => say(n.boosted ? 'THROUGH THE WALL' : 'WALL BROKEN', n.boosted ? 'no speed lost' : 'bring a boost next time', n.boosted ? 'good' : ''),
    shortcut: (n) => say('SHORTCUT', `saves ${(n.cut.saved / 33).toFixed(1)} s`, 'good'), ditch: () => say('BRIDGE IS UP', 'tip its run first', 'bad'), 'last-lap': () => say('LAST LAP', '', 'hot', 1.6), lap: (n) => say('LAP', `${n.time.toFixed(2)} s`, '', 1.2),
    ramp: () => say('SLAB RAMP', '+0.45 s boost', 'good', 0.8), line: (n) => { if (n.seconds > 0) say(`${n.hit} OF ${n.of} PIPS`, `${n.corner.name}, on the line: +${n.seconds.toFixed(2)} s boost`, 'good', 1.1); }, matched: () => say('MATCH! DOUBLE', 'your tile met the open end', 'hot', 1.2),
    'house-rule': (n) => say(n.card.name, `Your house rule. ${n.card.says}`, 'hot', 1.8), rolled: (n) => say(`ROLLED A ${n.rolled}`, '', 'good', 0.9), item: (n) => say(eightItems[n.key].name, eightItems[n.key].says, '', 1.1),
  };
  return { say, hear(race) { for (const n of race.news) { if (n.called) continue; n.called = true; if (n.what === 'slab' && n.kart?.isPlayer && n.caught.some((k) => k !== n.kart)) say(`FLATTENED ${n.caught.filter((k) => k !== n.kart).map((k) => k.racer.short).join(' + ')}`, 'your run, your slab', 'hot', 1.7); else if (n.what === 'spun' && n.by?.isPlayer && !n.kart.isPlayer && !yourSlabIsFalling(race)) say(`${n.kart.racer.short} SPUN ONCE`, n.kart.covered > race.player.covered ? `your ${n.cause.toLowerCase()} hit from ${Math.max(1, Math.round(n.kart.covered - race.player.covered))} m` : `your ${n.cause.toLowerCase()}, ${Math.max(1, Math.round(race.player.covered - n.kart.covered))} m behind you`, 'hot', 1.5); else if ((n.kart?.isPlayer || n.what === 'go') && (n.what === 'spun' || !yourSlabIsFalling(race))) read[n.what]?.(n); } }, tick(dt) { if (left > 0 && (left -= dt) <= 0) place.className = ''; } };
}
