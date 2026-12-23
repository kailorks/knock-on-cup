// How a kart moves: a wheel, a throttle and a drift that swings the tail out and tightens the line.
import { clamp, toward } from '../kit/small-sums.js';
import { BOOST_SPEED } from '../rules/pips-become-boost.js';
import { SAND } from '../items/sand-timer-slows-the-front.js';

export const TOP_SPEED = 33;           // metres a second, before racer, tow or boost
export const DRIFT_ANGLE = 0.52;

export function wantedSpeed(kart, input) {
  let want = TOP_SPEED * kart.racer.top * kart.pace;
  if (kart.verge && kart.boost <= 0 && kart.king <= 0 && kart.rattle <= 0) want *= 0.6;
  if (kart.boost > 0) want *= BOOST_SPEED; else if (kart.tow > 0.15) want *= 1.05;
  if (kart.place === 1) want *= kart.house.leaderPace;
  if (kart.king > 0) want *= 1.14;
  if (kart.rattle > 0) want *= 1.09;
  if (kart.sand > 0) want *= SAND.speed;
  want *= 1 - (kart.drift ? 0.05 : 0.11 * Math.abs(kart.steer));
  if (input.brake) return -6;
  return input.gas ? want : want * 0.15;
}

export function steerAndRoll(kart, input, dt) {
  if (kart.fly) return;
  const spinning = kart.spin > 0;
  kart.steer = toward(kart.steer, spinning ? 0 : clamp(input.steer, -1, 1), 11, dt);
  const want = spinning ? 7 : kart.wheelspin > 0 ? 3 : wantedSpeed(kart, input);
  const rate = want < kart.speed ? (input.brake ? 2.6 : kart.boost > 0 ? 1 : 1.5) : kart.boost > 0 ? 4.2 : 0.95;
  kart.speed += clamp((want - kart.speed) * rate, input.brake ? -30 : -24, kart.boost > 0 ? 46 : 15) * dt;
  if (kart.wheelspin > 0) kart.wheelspin -= dt;
  const bite = clamp(Math.abs(kart.speed) / 9, 0, 1) * kart.racer.grip * kart.house.grip, quick = clamp(kart.speed / TOP_SPEED, 0, 1.4);
  const inward = kart.steer * kart.drift;
  const turn = kart.drift ? kart.drift * (0.82 + 0.74 * inward) : kart.steer * (1.42 - 0.38 * quick);
  kart.course -= turn * bite * dt * (kart.speed < 0 ? -1 : 1);       // a right-hand turn is a falling angle
  kart.slide = toward(kart.slide, kart.drift ? kart.drift * DRIFT_ANGLE * (0.8 + 0.35 * inward) : kart.steer * 0.1, kart.drift ? 7 : 9, dt);
  kart.x += Math.sin(kart.course) * kart.speed * dt;
  kart.z += Math.cos(kart.course) * kart.speed * dt;
}
