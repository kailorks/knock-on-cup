// SAND TIMER: everyone in front of you wades for three and a half seconds.
import { tellEveryone } from '../race/tell-everyone.js';
export const SAND = { seconds: 3.5, speed: 0.74 };
export const sandTimer = {
  key: 'sand', name: 'SAND TIMER', colour: '#ff7a1a', says: 'Slows every kart ahead of you.',
  use(race, kart, double) { const slowed = race.karts.filter((k) => k.place < kart.place && k.king <= 0 && !k.finished); for (const k of slowed) k.sand = SAND.seconds * (double ? 1.6 : 1); tellEveryone(race, 'sand', kart, { slowed }); },
  worthIt: (race, kart) => kart.place > 3,
};
