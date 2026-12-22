// Drives every layout alone, writes down its corners, runs, shortcuts and a lap time, and sets the medals from that lap.
//   node tools/time-every-layout.mjs      rewrites game/src/tracks/layout-facts.js
import { writeFileSync } from 'node:fs';
import { twentyFourCircuits } from '../game/src/tracks/twenty-four-circuits.js';
import { layOutACircuit } from '../game/src/tracks/lay-out-a-circuit.js';
import { setUpARace } from '../game/src/race/set-up-a-race.js';
import { stepTheRace } from '../game/src/race/step-the-race.js';

const facts = {};
for (const c of twentyFourCircuits) for (const back of [false, true]) {
  const track = layOutACircuit(c, back), race = setUpARace(track, { alone: true, seed: 5 });
  while (!race.player.finished && race.clock < 240) { stepTheRace(race); race.news.length = 0; }
  facts[`${c.key}${back ? '-back' : ''}`] = { metres: Math.round(track.length), corners: track.corners.length, runs: track.runs.length, shortcuts: track.shortcuts.length, lap: Number(race.player.best.toFixed(2)) };
}
const rows = Object.entries(facts).map(([k, f]) => `  '${k}': { metres: ${f.metres}, corners: ${f.corners}, runs: ${f.runs}, shortcuts: ${f.shortcuts}, lap: ${f.lap} },`).join('\n');
writeFileSync('game/src/tracks/layout-facts.js', `// Written by tools/time-every-layout.mjs: what each layout holds, and the lap a careful driver does alone.\nexport const layoutFacts = {\n${rows}\n};\n/** Gold beats the careful driver by six hundredths, silver by two, bronze is near enough. */\nexport const medalTimes = (key) => { const { lap } = layoutFacts[key]; return { gold: lap * 0.94, silver: lap * 0.98, bronze: lap * 1.04 }; };\nexport const layoutKey = (circuit, backwards) => \`\${circuit.key}\${backwards ? '-back' : ''}\`;\n`);
console.log(Object.values(facts).reduce((n, f) => n + f.corners, 0), 'corners over', Object.keys(facts).length, 'layouts; laps', Math.min(...Object.values(facts).map((f) => f.lap)), 'to', Math.max(...Object.values(facts).map((f) => f.lap)));
