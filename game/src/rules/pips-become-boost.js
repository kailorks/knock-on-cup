// Boost comes in seconds. Every source of it goes through here, so it always looks and sounds the same.
import { tellEveryone } from '../race/tell-everyone.js';

export const SECONDS_A_PIP = 0.27;
export const BOOST_SPEED = 1.3;

export function giveBoost(race, kart, seconds, why) {
  if (seconds <= 0 || kart.spin > 0) return;
  kart.boost = Math.min(3.6, Math.max(kart.boost, 0) + seconds * race.house.boostLasts);
  kart.boostFull = kart.boost; kart.boostWhy = why;
  tellEveryone(race, 'boost', kart, { why, seconds });
}
export function burnBoost(kart, dt) { if (kart.boost > 0) kart.boost = Math.max(0, kart.boost - dt); }
