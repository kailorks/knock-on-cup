// TIDDLYWINK: flicks your kart sixty metres down the road, over everybody's head.
import { tellEveryone } from '../race/tell-everyone.js';
export const FLIGHT = { seconds: 1.35, metres: 66, height: 7.5 };
export const tiddlywink = {
  key: 'wink', name: 'TIDDLYWINK', colour: '#22c55e', says: 'Flicks you over the pack.',
  use(race, kart, double) { if (kart.lane) return false; kart.fly = { t: 0, from: kart.s, side: kart.side, metres: FLIGHT.metres * (double ? 1.6 : 1) }; kart.drift = 0; kart.pips = 0; tellEveryone(race, 'flick', kart); return true; },
  worthIt: (race, kart) => !kart.lane,
};
