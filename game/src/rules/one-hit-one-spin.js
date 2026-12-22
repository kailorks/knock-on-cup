// Whatever hits you, you spin exactly once, and then nothing can touch you for two seconds.
import { TAU, ease } from '../kit/small-sums.js';
import { tellEveryone } from '../race/tell-everyone.js';

export const SPIN_SECONDS = 0.95;
export const SAFE_SECONDS = 2;

export const canBeHit = (kart) => kart.spin <= 0 && kart.safe <= 0 && kart.king <= 0 && !kart.fly && !kart.finished;

export function hitOnce(race, kart, cause, by = null) {
  if (!canBeHit(kart)) return false;
  kart.spin = SPIN_SECONDS; kart.spinCause = cause;
  kart.speed *= 0.4; kart.boost = 0; kart.drift = 0; kart.pips = 0; kart.tow = 0;
  kart.count.spins++;
  if (by && by !== kart) by.count.hits++;
  tellEveryone(race, 'spun', kart, { cause, by });
  return true;
}
export function turnTheSpin(kart, dt) {
  if (kart.spin > 0) { kart.spin -= dt; if (kart.spin <= 0) { kart.spin = 0; kart.safe = SAFE_SECONDS; } } else if (kart.safe > 0) kart.safe = Math.max(0, kart.safe - dt);
}
/** How far round the single spin has got: nought to one full turn. */
export const spinAngle = (kart) => (kart.spin > 0 ? TAU * ease(1 - kart.spin / SPIN_SECONDS) : 0);
