// When a rival uses what it is holding: when it would do some good, after a moment's thought.
import { gapAheadAndBehind } from './look-around.js';
import { eightItems } from '../items/eight-items.js';
export function decideToThrow(race, kart, bend) {
  if (!kart.item || kart.heldFor < kart.mind.patience) return false;
  const { ahead, behind } = gapAheadAndBehind(race, kart);
  const go = eightItems[kart.item].worthIt(race, kart, ahead, Math.abs(bend), behind) || kart.heldFor > 9;
  if (go) kart.mind.patience = 0.7 + kart.dice() * 2.6;
  return go;
}
