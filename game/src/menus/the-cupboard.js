// The front of the game: pick a piece, pick a board, pick how to play. Everything is on one open cupboard.
import { twelveRacers } from '../racers/twelve-racers.js';
import { twentyFourCircuits } from '../tracks/twenty-four-circuits.js';
import { eightWorlds, worldCalled } from '../worlds/eight-worlds.js';
import { layoutFacts, layoutKey, medalTimes } from '../tracks/layout-facts.js';
import { smoothLoop } from '../tracks/smooth-loop.js';
import { keep, won } from '../saves/what-you-have-won.js';
import { sayTheTime } from '../hud/say-the-place.js';
import { trueCounts } from '../hud/true-counts.js';

const maps = {};
function mapOf(circuit) {
  if (!maps[circuit.key]) { const { points } = smoothLoop(circuit.points), xs = points.map((p) => p[0]), zs = points.map((p) => p[1]), a = Math.min(...xs), b = Math.min(...zs), w = Math.max(...xs) - a, h = Math.max(...zs) - b; maps[circuit.key] = `<svg viewBox="${a - 26} ${b - 26} ${w + 52} ${h + 52}"><path d="M${points.filter((_, i) => i % 6 === 0).map((p) => `${p[0].toFixed(0)} ${p[1].toFixed(0)}`).join('L')}Z" fill="none" stroke="#1d2033" stroke-width="42"/><path d="M${points.filter((_, i) => i % 6 === 0).map((p) => `${p[0].toFixed(0)} ${p[1].toFixed(0)}`).join('L')}Z" fill="none" stroke="#fff" stroke-width="20"/></svg>`; }
  return maps[circuit.key];
}
const bars = (r) => [['SPEED', (r.top - 0.99) / 0.024], ['GRIP', (r.grip - 0.92) / 0.15], ['WEIGHT', (r.weight - 0.7) / 0.6]].map(([n, v]) => `<div class="stat"><span>${n}</span>${[1, 2, 3, 4, 5, 6].map((i) => `<i class="${v * 6 >= i - 0.5 ? 'on' : ''}"></i>`).join('')}</div>`).join('');
export const medalFor = (key) => { const lap = won().laps[key], m = medalTimes(key); return !lap ? '' : lap <= m.gold ? 'gold' : lap <= m.silver ? 'silver' : lap <= m.bronze ? 'bronze' : ''; };

export function theCupboard(root, portraits, { onRace, onLook }) {
  function draw() {
    const w = won(), racer = twelveRacers.find((r) => r.key === w.racer), circuit = twentyFourCircuits.find((c) => c.key === w.circuit), key = layoutKey(circuit, w.backwards), facts = layoutFacts[key], m = medalTimes(key), t = trueCounts;
    root.innerHTML = `<div class="front">
      <section class="who"><h1>KNOCK-ON CUP</h1><p class="rule">Clip the gold tile at the apex. The run falls ahead of you, and its last slab lands on the leaders.</p>
        <div class="racers">${twelveRacers.map((r) => `<button data-racer="${r.key}" class="${r.key === w.racer ? 'on' : ''}" style="--c:${r.colour}"><img src="${portraits[r.key]}" alt=""><b>${r.name}</b></button>`).join('')}</div>
        <div class="chosen" style="--c:${racer.colour}"><b>${racer.name}</b><em>${racer.says}</em>${bars(racer)}</div></section>
      <section class="where"><h2>${t.circuits} circuits, both ways round</h2>
        <div class="atlas">${eightWorlds.map((world) => `<div class="shelf"><h3 style="background:${world.banner}">${world.name}</h3>${twentyFourCircuits.filter((c) => c.world === world.key).map((c) => `<button data-circuit="${c.key}" class="${c.key === w.circuit ? 'on' : ''}" style="--g:${world.ground[0]}">${mapOf(c)}<b>${c.name}</b><i class="${medalFor(layoutKey(c, w.backwards))}"></i></button>`).join('')}</div>`).join('')}</div>
        <div class="facts"><b>${circuit.name}${w.backwards ? ', backwards' : ''}</b><span>${worldCalled(circuit.world).name}. ${facts.metres} m, ${facts.corners} corners, ${facts.runs} runs, ${facts.shortcuts} shortcuts${w.found[key] ? '' : ', one still hidden'}</span><span>Lap medals ${sayTheTime(m.gold)}, ${sayTheTime(m.silver)}, ${sayTheTime(m.bronze)}. Your best ${sayTheTime(w.laps[key])}</span></div>
        <div class="ways"><button data-do="turn">${w.backwards ? 'Backwards' : 'Forwards'}</button>${['gentle', 'keen', 'fierce'].map((p) => `<button data-pace="${p}" class="${p === w.pace ? 'on' : ''}">${p}</button>`).join('')}<button data-do="sound">${w.sound ? 'Sound on' : 'Sound off'}</button></div>
        <div class="play"><button class="big" data-play="race">Race</button><button data-play="cup">Cup, 3 rounds${w.cups[circuit.world] ? `, best ${w.cups[circuit.world]}` : ''}</button><button data-play="time">Time trial</button></div>
      </section></div>
      <p class="keys"><b>Arrows or WASD</b> drive <b>Space</b> hold to drift <b>E</b> throw <b>Q</b> look back <b>P</b> pause <b>Mouse</b> left goes, move steers, right drifts, wheel throws</p>`;
  }
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.racer) keep({ racer: d.racer }); if (d.circuit) { keep({ circuit: d.circuit }); onLook(); } if (d.pace) keep({ pace: d.pace }); if (d.do === 'turn') { keep({ backwards: !won().backwards }); onLook(); } if (d.do === 'sound') { keep({ sound: !won().sound }); onLook('sound'); }
    if (d.play) return onRace(d.play); if (d.racer || d.circuit || d.pace || d.do === 'turn' || d.do === 'sound') draw();
  });
  return { open() { root.hidden = false; root.className = 'open'; draw(); }, close() { root.hidden = true; root.innerHTML = ''; }, draw };
}
