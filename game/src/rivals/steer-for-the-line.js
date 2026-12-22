// A rival drives with the same wheel, throttle and drift button you have.
import { clamp, turnBetween } from '../kit/small-sums.js';
import { besideTheLine } from '../tracks/measure-the-line.js';

export function steerForTheLine(race, kart, wantedSide, input) {
  const line = kart.lane ? kart.lane.line : race.track.line, s = kart.lane ? kart.laneIndex * line.step : kart.s;
  const look = 6 + kart.speed * 0.34, p = besideTheLine(line, s + look, kart.lane ? 0 : wantedSide(kart.s + look));
  const off = turnBetween(kart.course, Math.atan2(p.x - kart.x, p.z - kart.z));
  input.steer = clamp(-off * 3.1, -1, 1);
  const i = Math.round((s + look * 0.8) / line.step), bend = line.closed ? line.bend[((i % line.n) + line.n) % line.n] : line.bend[Math.min(line.n - 1, i)];
  const need = Math.abs(bend) * kart.speed, sharp = need > 0.78 && Math.sign(bend) === Math.sign(input.steer) && Math.abs(input.steer) > 0.3;
  if (!kart.drift) input.drift = sharp && !kart.lane;
  else { input.drift = need > 0.42 && Math.sign(bend || kart.drift) === kart.drift; input.steer = clamp(-off * 3.1 - kart.drift * 0.35, -1, 1); }
  input.gas = true;
  input.brake = need > 1.75 && kart.speed > 26;
  return bend;
}
