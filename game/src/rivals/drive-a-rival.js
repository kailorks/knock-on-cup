// One rival's turn at the wheel.
import { chooseALane } from './choose-a-lane.js';
import { steerForTheLine } from './steer-for-the-line.js';
import { decideToThrow } from './decide-to-throw.js';
import { takeTheShortcut } from './take-the-shortcut.js';

export const freshMind = (dice, id) => ({ drift: dice.between(-1.4, 1.4), patience: dice.between(0.6, 2.4), boxLane: id % 4, tileAsked: -1, clip: -1, sawFall: null, dodges: false, cutAsked: null, cutting: null, reaction: dice.between(0.05, 0.75) });

export function driveARival(race, kart, input) {
  input.use = false; input.brake = false; input.drift = false;
  if (race.clock < 0) { input.steer = 0; input.gas = race.clock > -kart.mind.reaction; return input; }
  let bend = 0;
  if (!takeTheShortcut(race, kart, input)) bend = steerForTheLine(race, kart, chooseALane(race, kart), input);
  if (kart.lane && kart.laneIndex === 0) kart.mind.tileAsked = -1;
  if (kart.covered > 0 && Math.floor(kart.covered / 200) !== kart.mind.stretch) { kart.mind.stretch = Math.floor(kart.covered / 200); kart.mind.tileAsked = -1; kart.mind.cutAsked = null; }
  input.use = decideToThrow(race, kart, bend);
  return input;
}
