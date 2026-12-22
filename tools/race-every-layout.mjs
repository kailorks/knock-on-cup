// Races every layout in Node with no picture: rivals drive all twelve karts, by the same rules a person has.
//   node tools/race-every-layout.mjs [first] [count]
import { twentyFourCircuits } from '../game/src/tracks/twenty-four-circuits.js';
import { layOutACircuit } from '../game/src/tracks/lay-out-a-circuit.js';
import { setUpARace } from '../game/src/race/set-up-a-race.js';
import { stepTheRace } from '../game/src/race/step-the-race.js';

const all = twentyFourCircuits.flatMap((c) => [[c, false], [c, true]]), from = Number(process.argv[2] ?? 0), some = all.slice(from, from + Number(process.argv[3] ?? 48));
const total = {}; let failed = 0;
for (const [c, back] of some) {
  const race = setUpARace(layOutACircuit(c, back), { seed: 7, pace: 'keen' }), worst = { spin: 0 };
  while (race.home.length < 12 && race.clock < 260) { stepTheRace(race); for (const n of race.news) total[n.what] = (total[n.what] ?? 0) + 1; race.news.length = 0; }
  const t = race.home.map((k) => k.time), sum = (n) => race.karts.reduce((a, k) => a + k.count[n], 0);
  const lost = race.karts.some((k) => !Number.isFinite(k.x)), ok = race.home.length === 12 && !lost;
  if (!ok) failed++;
  const best = Math.min(...race.karts.map((k) => k.best));
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${c.key.padEnd(10)} ${back ? 'back' : 'fwd '} won ${t[0]?.toFixed(1)} 2nd +${(t[1] - t[0]).toFixed(2)} 6th +${(t[5] - t[0]).toFixed(1)} last +${(t.at(-1) - t[0]).toFixed(1)} best lap ${best.toFixed(1)} | spins ${sum('spins')} tips ${sum('tips')} slabs ${sum('slabs')} bridges ${sum('bridges')} cuts ${sum('shortcuts')} drifts ${sum('drifts')} apex ${sum('apexes')} items ${sum('items')} passes ${sum('passes')} home ${race.home.length}`);
}
console.log(some.length - failed, 'of', some.length, 'layouts raced to the flag', JSON.stringify(total));
process.exitCode = failed ? 1 : 0;
