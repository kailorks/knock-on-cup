// Hold a drift and the domino on your dashboard fills, pip by pip, to a double six... of which you may keep six.
import { tellEveryone } from '../race/tell-everyone.js';
import { giveBoost, SECONDS_A_PIP } from './pips-become-boost.js';

export const MOST_PIPS = 6;

export function holdOrReleaseDrift(race, kart, input, dt) {
  const able = kart.spin <= 0 && !kart.fly && kart.speed > 13;
  if (!kart.drift && able && input.drift && Math.abs(input.steer) > 0.25) {
    kart.drift = Math.sign(input.steer); kart.pips = 0; kart.driftFor = 0;
    tellEveryone(race, 'drift-begins', kart);
  }
  if (!kart.drift) return;
  if (!able) { kart.drift = 0; kart.pips = 0; return; }
  if (input.drift) {
    const before = Math.floor(kart.pips);
    kart.driftFor += dt;
    kart.pips = Math.min(MOST_PIPS, kart.pips + dt * race.house.pipRate * (1.55 + 0.95 * Math.max(0, input.steer * kart.drift)));
    if (Math.floor(kart.pips) > before) tellEveryone(race, 'pip', kart, { pips: Math.floor(kart.pips) });
    return;
  }
  const pips = Math.floor(kart.pips);
  kart.drift = 0; kart.pips = 0;
  if (pips > 0) { kart.count.drifts++; kart.won.drift += pips * SECONDS_A_PIP; giveBoost(race, kart, pips * SECONDS_A_PIP, `${pips} PIP DRIFT`); }
}
