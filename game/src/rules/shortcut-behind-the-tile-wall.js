// The first shortcut is not on the map until you have found it. A row of standing tiles hides the way in.
// Hit it on a boost and you lose nothing; hit it cold and it costs you half your speed.
import { tellEveryone } from '../race/tell-everyone.js';

export function breakTheTileWall(race, kart, cut) {
  if (cut.away > 0) return true;
  cut.away = 9;
  const boosted = race.house.openGates || kart.boost > 0 || kart.king > 0;
  if (!boosted) kart.speed *= 0.5;
  tellEveryone(race, 'wall', kart, { boosted, cut });
  return true;
}
