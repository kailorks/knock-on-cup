// A wooden tune that is written as it goes, a step quicker on the last lap.
import { knock, rush, workshop } from './the-workshop.js';
const scale = [0, 2, 4, 7, 9, 12, 14, 16], chords = [0, 5, 7, 3], note = (semi, base = 261.6) => base * 2 ** (semi / 12);
export function xylophoneTune() {
  let step = 0, next = 0;
  return { play(on, quick = false, seed = 1) {
    const w = workshop(); if (!w || !on) { next = 0; return; } const t = w.ctx.currentTime, beat = quick ? 0.115 : 0.14; if (!next) next = t + 0.1;
    while (next < t + 0.2) {
      const bar = Math.floor(step / 16), root = chords[bar % 4], k = step % 16, wait = next - t, pick = (step * 7 + seed * 5 + ((bar * 3) % 5) * k) % 8;
      if ([0, 3, 6, 8, 11, 14].includes(k) || (bar % 4 === 3 && k % 2 === 0)) knock(note(root + scale[pick], 523.2), { wait, long: 0.16, slide: 1, loud: 0.07 });
      if (k % 8 === 0) knock(note(root, 130.8), { wait, long: 0.3, slide: 0.98, loud: 0.13 }); if (k % 8 === 6) knock(note(root + 7, 130.8), { wait, long: 0.2, slide: 1, loud: 0.09 }); if (k % 4 === 2) rush(5200, { wait, long: 0.04, loud: 0.035 });
      step++; next += beat;
    }
  } };
}
