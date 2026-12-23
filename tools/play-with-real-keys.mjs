// Clicks through the menu and drives a whole race, or all three rounds of a cup, with real key presses, then reports what happened.
//   node tools/play-with-real-keys.mjs [race|time|cup]
import { writeFileSync } from 'node:fs';
import { openChrome, sleep } from './headless-chrome.mjs';

const kind = process.argv[2] ?? 'race', chrome = await openChrome({ width: 960, height: 600, most: 520 });
await chrome.go(''); if (!(await chrome.until("document.body?.dataset.ready === 'yes'", 40))) { console.log('never opened', chrome.problems); process.exit(1); }
await sleep(400);
await chrome.run(`document.querySelector('[data-play=${kind}]').click()`);
// Looks at the road the way a player would, and says which keys to hold.
await chrome.run(`window.wants = () => { const r = window.knockOn.now.race, k = r.player, L = r.track.line, n = L.n, ahead = 6 + k.speed * 0.42; let i = Math.round(((k.s + ahead) / r.track.length) * n) % n; const dx = L.x[i] - k.x, dz = L.z[i] - k.z; let t = Math.atan2(dx, dz) - k.course; t = Math.atan2(Math.sin(t), Math.cos(t));
  return { clock: r.clock, mode: window.knockOn.now.mode, turn: t, speed: k.speed, place: k.place, lap: k.lap, drift: k.drift, item: k.item, done: k.finished, yours: r.dealt?.by === k, rule: r.rule?.card.key, matched: k.count.matches, lines: k.count.lines, drawn: window.drawn, used: k.count.items ?? 0 }; }`);
await chrome.run("window.drawn = 0; (function tick() { window.drawn++; requestAnimationFrame(tick); })()");
const held = {}, hold = async (code, on) => { if (Boolean(held[code]) !== on) { held[code] = on; await (on ? chrome.keyDown(code) : chrome.keyUp(code)); } };
const rounds = kind === 'cup' ? 3 : 1;
for (let round = 1; round <= rounds; round++) {
if (round > 1) { await chrome.run("document.querySelector('[data-after=next]').click()"); await sleep(300); }
const seen = { places: new Set(), items: new Set(), rules: new Set(), drifts: 0, frames: 0 }, start = Date.now(); let last = null, wasDrift = 0;
while (Date.now() - start < 150000) {
  const w = await chrome.run('window.wants()'); last = w; if (w.mode === 'home') break; seen.frames++;
  // a turn to the right makes the course smaller
  await hold('ArrowUp', w.clock > -0.2); await hold('ArrowRight', w.turn < -0.05 || (w.drift !== 0 && w.turn < 0)); await hold('ArrowLeft', w.turn > 0.05 || (w.drift !== 0 && w.turn > 0));
  await hold('Space', Math.abs(w.turn) > 0.2 || (w.drift !== 0 && Math.abs(w.turn) > 0.07));
  await hold('Digit1', Boolean(w.yours) && w.speed > 0); if (w.rule) seen.rules.add(w.rule); await hold('KeyE', Boolean(w.item) && seen.frames % 6 < 3); if (w.item) seen.items.add(w.item); if (w.drift && !wasDrift) seen.drifts++; wasDrift = w.drift; seen.places.add(w.place); await sleep(25);
}
for (const c of Object.keys(held)) await hold(c, false);
await sleep(300); const card = await chrome.run("document.getElementById('cupboard').innerText.slice(0, 500)");
writeFileSync(process.argv[3] ?? '../work/played.jpg', await chrome.photograph(85));
console.log(JSON.stringify({ kind, round, seconds: (Date.now() - start) / 1000, clock: last.clock, last: last.mode, place: last.place, places: [...seen.places], drifts: seen.drifts, items: [...seen.items], rules: [...seen.rules], matched: last.matched, lines: last.lines, framesASecond: Math.round(last.drawn / ((Date.now() - start) / 1000)) })); console.log(card.replace(/\n+/g, ' | '));
}
if (rounds > 1) { await chrome.run("document.querySelector('[data-after=next]').click()"); await sleep(400); console.log('after the cup:', await chrome.run("document.querySelector('[data-play=cup]')?.innerText ?? 'no cupboard'")); }
console.log('problems:', chrome.problems.length ? [...new Set(chrome.problems)].join('\n').slice(0, 1500) : 'none');
await chrome.close();
