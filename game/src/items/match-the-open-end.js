// Every item comes on a domino with a number at each end. The last tile anyone played leaves an open end on the table.
// Play a tile that matches it, as in dominoes, and the item counts double. Your other number becomes the new open end.
import { tellEveryone } from '../race/tell-everyone.js';
export const drawTheEnds = (dice) => [1 + Math.floor(dice() * 6), 1 + Math.floor(dice() * 6)];
export const tileMatches = (race, kart) => Boolean(kart.ends) && (race.house.everyTileMatches || kart.ends.includes(race.openEnd));
export function leaveAnOpenEnd(race, kart) {
  const [a, b] = kart.ends, matched = tileMatches(race, kart); race.openEnd = a === race.openEnd ? b : b === race.openEnd ? a : b;
  if (matched) { kart.count.matches++; tellEveryone(race, 'matched', kart, { open: race.openEnd }); }
  return matched;
}
