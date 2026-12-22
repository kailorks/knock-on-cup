// Records a lap five times a second and plays the best one back beside you.
import { keep, won } from './what-you-have-won.js';
import { turnBetween } from '../kit/small-sums.js';
const EVERY = 0.2;
export function ghostOfYourBestLap(key) {
  let track = [], best = won().ghosts[key] ?? null;
  return {
    get time() { return best?.time ?? Infinity; },
    note(kart, clock) { const t = clock - kart.lapFrom; if (track.length * EVERY <= t) track.push([Number(kart.x.toFixed(1)), Number(kart.z.toFixed(1)), Number((kart.course - kart.slide).toFixed(2))]); },
    lapDone(time) { const better = time < (best?.time ?? Infinity); if (better) { best = { time, track }; keep({ ghosts: { ...won().ghosts, [key]: best } }); } track = []; return better; },
    at(t) { if (!best) return null; const f = t / EVERY, i = Math.floor(f), a = best.track[i], b = best.track[i + 1]; if (!a || !b) return null; const k = f - i; return { x: a[0] + (b[0] - a[0]) * k, z: a[1] + (b[1] - a[1]) * k, turn: a[2] + turnBetween(a[2], b[2]) * k }; },
  };
}
