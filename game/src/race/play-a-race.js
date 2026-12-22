// Runs a race in real time: sixty steps a second whatever the screen does.
import { stepTheRace, TICK } from './step-the-race.js';
export function playARace(race) {
  let owed = 0;
  return { forward(seconds, input, each) { owed = Math.min(owed + seconds, 0.12); while (owed >= TICK) { stepTheRace(race, input); each?.(); owed -= TICK; } } };
}
