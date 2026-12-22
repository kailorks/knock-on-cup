// Counts laps by ground covered, so neither a shortcut nor a reverse gear can fool it.
import { loopGap } from '../kit/small-sums.js';
import { tellEveryone } from '../race/tell-everyone.js';

export function countTheLap(race, kart) {
  const L = race.track.length;
  kart.covered += loopGap(kart.wasS, kart.s, L);
  const lap = Math.max(1, Math.floor(kart.covered / L) + 1);
  if (lap <= kart.lap) return;
  const over = Math.max(0, kart.covered - (lap - 1) * L), at = race.clock - over / Math.max(8, kart.speed), time = at - kart.lapFrom;
  kart.laps.push(time); kart.lapFrom = at; kart.lap = lap;
  if (time < kart.best) kart.best = time;
  if (lap > race.laps) finish(race, kart, at); else tellEveryone(race, lap === race.laps ? 'last-lap' : 'lap', kart, { time });
}
function finish(race, kart, at) {
  kart.finished = true; kart.time = at; kart.lap = race.laps;
  race.home.push(kart);
  race.home.sort((a, b) => a.time - b.time);
  tellEveryone(race, 'finish', kart);
}
