// The second shortcut has a ditch across it. It is open only while a fallen slab bridges the ditch.
import { tellEveryone } from '../race/tell-everyone.js';

export const bridgeIsDown = (race, cut) => race.house.openGates || race.runs.some((run) => run.opens && run.opens.from === cut.from && (run.state === 'down' || (run.state === 'rising' && run.t < 0.3)));
export function turnedBackAtTheDitch(race, kart) {
  kart.speed = Math.min(kart.speed, 5); kart.boost = 0; kart.drift = 0;
  tellEveryone(race, 'ditch', kart);
}
