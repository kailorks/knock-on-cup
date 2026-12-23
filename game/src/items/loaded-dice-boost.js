// LOADED DICE: the pips you roll are the boost you get. They are loaded in favour of whoever is losing.
import { giveBoost } from '../rules/pips-become-boost.js';
import { tellEveryone } from '../race/tell-everyone.js';
export const loadedDice = {
  key: 'dice', name: 'LOADED DICE', colour: '#ee2f3c', says: 'Roll 1 to 6. The further back, the better they roll.',
  use(race, kart, double) {
    const behind = (kart.place - 1) / (race.karts.length - 1), rolled = Math.max(1, Math.min(6, Math.ceil(6 * Math.pow(kart.dice(), 1.25 - 0.95 * behind))));
    kart.rolled = rolled; giveBoost(race, kart, (0.4 + rolled * 0.33) * (double ? 1.6 : 1), `ROLLED A ${rolled}`); tellEveryone(race, 'rolled', kart, { rolled });
  },
  worthIt: (race, kart, ahead, bend) => bend < 1 / 60,
};
