// Five lights, then green. Press the throttle inside the last third of a second for a perfect launch.
import { tellEveryone } from '../race/tell-everyone.js';
import { giveBoost } from './pips-become-boost.js';

export const LIGHTS_SECONDS = 3.6;
export const lightsLit = (race) => (race.clock >= 0 ? 0 : Math.min(5, Math.floor((race.clock + LIGHTS_SECONDS) / 0.62)));

export function watchTheLights(race, kart, input) {
  if (race.clock < 0) { if (input.gas && kart.revved === null) kart.revved = race.clock; if (!input.gas) kart.revved = null; return; }
  if (kart.launched) return;
  kart.launched = true;
  const early = kart.revved === null ? null : -kart.revved;
  if (early !== null && early <= 0.38) { giveBoost(race, kart, 0.9, 'PERFECT LAUNCH'); tellEveryone(race, 'launch', kart, { grade: 'PERFECT LAUNCH' }); }
  else if (early !== null && early > 1.6) { kart.wheelspin = 0.7; tellEveryone(race, 'launch', kart, { grade: 'WHEELSPIN' }); }
}
