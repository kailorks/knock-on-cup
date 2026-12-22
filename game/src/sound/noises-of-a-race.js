// Gives each piece of news its noise. A run clicks up the scale as it falls, so you can hear how long you have.
import { TILE_GAP } from '../tracks/road-measures.js';
import { WAVE_SPEED } from '../tracks/place-the-runs.js';
import { knock, rush } from './the-workshop.js';
const tune = (notes, gap, more) => notes.forEach((n, i) => knock(n, { ...more, wait: i * gap }));
const noises = {
  go: () => tune([880, 1320], 0.09, { long: 0.35, slide: 1, loud: 0.3 }), pip: (n) => knock(420 + n.pips * 90, { long: 0.09, slide: 1.1, loud: 0.2 }), boost: () => rush(700, { long: 0.55, slide: 3.2, loud: 0.3 }), apex: () => tune([660, 990], 0.06, { long: 0.14, slide: 1 }),
  spun: () => { rush(1800, { long: 0.6, slide: 0.25, loud: 0.32 }); knock(300, { long: 0.5, slide: 0.3, shape: 'sawtooth', loud: 0.12 }); }, wall: () => { for (let i = 0; i < 6; i++) knock(900 - i * 70, { wait: i * 0.03, long: 0.07 }); rush(1200, { long: 0.25 }); }, box: () => tune([520, 700, 940], 0.05, { long: 0.1 }), item: () => tune([784, 1175], 0.07, { long: 0.2, slide: 1 }),
  used: () => rush(500, { long: 0.25, slide: 2 }), flick: () => knock(200, { long: 0.5, slide: 6, loud: 0.25 }), lands: () => knock(120, { long: 0.25, loud: 0.4 }), king: () => tune([523, 659, 784, 1047], 0.08, { long: 0.25, slide: 1 }), sand: () => rush(3000, { long: 1, slide: 0.4, tight: 3 }), bump: () => knock(170, { long: 0.08, loud: 0.16 }), scrape: () => rush(2400, { long: 0.16, loud: 0.12 }),
  ditch: () => tune([220, 165], 0.12, { long: 0.25, shape: 'square', loud: 0.1 }), shortcut: () => tune([659, 784, 988], 0.07, { slide: 1 }), 'last-lap': () => tune([784, 784, 1047, 1319], 0.11, { long: 0.2, slide: 1, loud: 0.3 }), lap: () => tune([784, 1047], 0.1, { slide: 1 }), finish: () => tune([523, 659, 784, 1047, 1319], 0.12, { long: 0.4, slide: 1, loud: 0.3 }), rolled: () => { for (let i = 0; i < 5; i++) knock(600 + (i % 2) * 200, { wait: i * 0.05, long: 0.05 }); },
};
export function noisesOfARace() {
  return { hear(race) { for (const n of race.news) { if (n.heard) continue; n.heard = true; const me = n.kart?.isPlayer;
    if (n.what === 'tipped') { const gap = Math.abs(n.run.from - race.player.s); if (me || gap < 200) n.run.tiles.forEach((t, i) => { if (i >= n.run.tippedFrom && i % 2 === 0) knock(1500 * Math.pow(0.968, i), { wait: ((i - n.run.tippedFrom) * TILE_GAP) / WAVE_SPEED, long: 0.05 + t.tall * 0.014, loud: 0.08 + t.tall * 0.02 }); }); }
    else if (n.what === 'slab') { knock(75, { long: 0.7, slide: 0.4, loud: 0.7 }); rush(300, { long: 0.6, slide: 0.3, loud: 0.5 }); }
    else if (me || n.what === 'go') noises[n.what]?.(n); } } };
}
