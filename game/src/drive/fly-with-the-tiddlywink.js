// While flicked, a kart follows the road from above and lands on it.
import { besideTheLine } from '../tracks/measure-the-line.js';
import { FLIGHT } from '../items/tiddlywink-flips-you-over.js';
import { tellEveryone } from '../race/tell-everyone.js';
import { clamp, wrap } from '../kit/small-sums.js';

export function flyWithTheTiddlywink(race, kart, input, dt) {
  const fly = kart.fly;
  if (!fly) return;
  fly.t += dt; fly.side = clamp(fly.side + input.steer * 6 * dt, -5.5, 5.5);
  const t = Math.min(1, fly.t / FLIGHT.seconds), p = besideTheLine(race.track.line, fly.from + FLIGHT.metres * t, fly.side);
  kart.x = p.x; kart.z = p.z; kart.course = p.course; kart.slide = 0; kart.height = FLIGHT.height * 4 * t * (1 - t); kart.flip = t;
  kart.index = Math.round(wrap(fly.from + FLIGHT.metres * t, race.track.length) / race.track.line.step) % race.track.line.n;
  if (t >= 1) { kart.fly = null; kart.height = 0; kart.speed = 34; tellEveryone(race, 'lands', kart); }
}
