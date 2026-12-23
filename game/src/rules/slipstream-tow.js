// Sit in another kart's tow for a second and a quarter and it slings you out.
import { loopGap } from '../kit/small-sums.js';
import { giveBoost } from './pips-become-boost.js';

export const TOW_SECONDS = 1.25;
export function takeTheTow(race, kart, dt) {
  let towed = false;
  if (kart.spin <= 0 && !kart.fly && kart.boost <= 0 && kart.speed > 22) for (const other of race.karts) {
    if (other === kart || other.fly || other.lane !== kart.lane) continue;
    const gap = loopGap(kart.s, other.s, race.track.length);
    if (gap > 2.5 && gap < 17 * race.house.towReach && Math.abs(other.side - kart.side) < 1.7) { towed = true; break; }
  }
  kart.tow = towed ? kart.tow + dt : Math.max(0, kart.tow - dt * 2.5);
  if (kart.tow >= TOW_SECONDS) { kart.tow = 0; kart.count.tows++; giveBoost(race, kart, 0.6 * race.house.towPays, 'TOW'); }
}
