// Lays out all 48 layouts, checks each can be raced, and draws them to an SVG to look at.
//   node tools/inspect-every-circuit.mjs [atlas.svg]
import { writeFileSync } from 'node:fs';
import { twentyFourCircuits } from '../game/src/tracks/twenty-four-circuits.js';
import { layOutACircuit } from '../game/src/tracks/lay-out-a-circuit.js';
import { besideTheLine } from '../game/src/tracks/measure-the-line.js';
import { loopGap } from '../game/src/kit/small-sums.js';

let svg = '', bad = 0, corners = 0, cuts = 0, runs = 0;
const path = (line, close) => Array.from({ length: Math.ceil(line.n / 3) }, (_, i) => `${i ? 'L' : 'M'}${line.x[i * 3].toFixed(0)} ${line.z[i * 3].toFixed(0)}`).join('') + (close ? 'Z' : '');
const dot = (p, r, c) => `<circle cx="${p.x.toFixed(0)}" cy="${p.z.toFixed(0)}" r="${r}" fill="${c}"/>`;
twentyFourCircuits.forEach((c, i) => [false, true].forEach((back) => {
  const t = layOutACircuit(c, back), l = t.line, wrong = [];
  let near = Infinity, tight = Infinity;
  for (let a = 0; a < l.n; a += 4) { tight = Math.min(tight, 1 / Math.abs(l.bend[a])); for (let b = a + 4; b < l.n; b += 4) if (Math.abs(loopGap(a, b, l.n)) > 60) near = Math.min(near, Math.hypot(l.x[a] - l.x[b], l.z[a] - l.z[b])); }
  if (near < 27) wrong.push(`road ${near.toFixed(0)} m from itself`);
  if (tight < 15) wrong.push(`radius ${tight.toFixed(0)} m`);
  if (t.straight < 110) wrong.push(`straight only ${t.straight.toFixed(0)} m`);
  if (t.shortcuts.length < 2) wrong.push(`${t.shortcuts.length} shortcut(s)`);
  if (t.runs.length < 3) wrong.push(`${t.runs.length} run(s)`);
  if (wrong.length) bad++;
  if (!back) corners += t.corners.length; cuts += t.shortcuts.length; runs += t.runs.length;
  console.log(`${c.key.padEnd(11)}${back ? 'back' : 'fwd '} ${l.length.toFixed(0)} m, ${t.corners.length} corners, runs ${t.runs.map((r) => `${r.name[0]}${r.long.toFixed(0)}/${r.reach}`).join(' ')}${wrong.length ? '   <-- ' + wrong.join(', ') : ''}`);
  const x = (i % 6) * 480 + 240, y = Math.floor(i / 6) * 680 + (back ? 340 : 0) + 170;
  svg += `<g transform="translate(${x} ${y})"><path d="${path(l, true)}" fill="none" stroke="#334" stroke-width="15"/>${t.shortcuts.map((s, k) => `<path d="${path(s.line)}" fill="none" stroke="${k ? '#e80' : '#0a6'}" stroke-width="7"/>`).join('')}${t.runs.map((r) => r.tiles.map((q) => dot(besideTheLine(l, q.s, q.side), 1 + q.tall / 3, '#c22')).join('') + dot(besideTheLine(l, r.from, r.side * 7), 5, '#fd0') + dot(besideTheLine(l, r.land, 0), 7, '#f0f')).join('')}${dot(besideTheLine(l, 0), 8, '#fff')}<text y="0" font-size="20">${c.key}${back ? ' back' : ''}</text></g>`;
}));
console.log(`${twentyFourCircuits.length} circuits, ${corners} named corners, ${cuts} shortcuts and ${runs} runs over 48 layouts, ${bad} layouts to fix`);
if (process.argv[2]) writeFileSync(process.argv[2], `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2880 2720" width="1440" height="1360"><rect width="2880" height="2720" fill="#bcd"/>${svg}</svg>`);
process.exitCode = bad ? 1 : 0;
