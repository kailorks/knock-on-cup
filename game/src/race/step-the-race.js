// One sixtieth of a second of racing, in order.
import { clipApexTiles, standApexTilesUp } from '../rules/clip-the-apex-tile.js';
import { letTheRunsFall } from '../rules/the-run-falls-ahead.js';
import { runOverThePips } from '../rules/pips-on-the-racing-line.js';
import { lastPlacePicksTheRule } from '../house-rules/last-place-picks-the-rule.js';
import { rideOverFallenSlabs } from '../rules/the-last-slab-lands.js';
import { rideTheFallenTiles } from '../rules/ride-the-fallen-tiles.js';
import { holdOrReleaseDrift } from '../rules/drift-fills-pips.js';
import { burnBoost } from '../rules/pips-become-boost.js';
import { turnTheSpin } from '../rules/one-hit-one-spin.js';
import { takeTheTow } from '../rules/slipstream-tow.js';
import { bumpAndShove } from '../rules/bump-and-shove.js';
import { countTheLap } from '../rules/lap-counter.js';
import { workOutThePlaces } from '../rules/who-is-winning.js';
import { watchTheLights } from '../rules/start-lights-launch.js';
import { driveThroughBoxes, turnTheTileOver } from '../items/tile-boxes-to-drive-through.js';
import { useTheHeldItem } from '../items/use-the-held-item.js';
import { moveTheThings } from '../items/things-on-the-road.js';
import { steerAndRoll } from '../drive/steer-and-roll.js';
import { flyWithTheTiddlywink } from '../drive/fly-with-the-tiddlywink.js';
import { keepOnTheRoad } from '../drive/keep-on-the-road.js';
import { driveARival } from '../rivals/drive-a-rival.js';
import { tellEveryone } from './tell-everyone.js';

export const TICK = 1 / 60;
const run = (kart, name, dt) => { if (kart[name] > 0) kart[name] = Math.max(0, kart[name] - dt); };

/** `player` is what the person is pressing; leave it out and a rival's mind drives their kart too. */
export function stepTheRace(race, player = null, dt = TICK) {
  const before = race.clock;
  race.clock += dt;
  if (before < 0 && race.clock >= 0) tellEveryone(race, 'go');
  for (const kart of race.karts) {
    const input = kart.isPlayer && player && !kart.finished ? player : driveARival(race, kart, kart.input);
    kart.pressing = input;
    watchTheLights(race, kart, input);
    if (race.clock < 0) continue;
    holdOrReleaseDrift(race, kart, input, dt);
    steerAndRoll(kart, input, dt);
    flyWithTheTiddlywink(race, kart, input, dt);
    keepOnTheRoad(race, kart);
    runOverThePips(race, kart);
    clipApexTiles(race, kart);
    rideTheFallenTiles(race, kart, dt);
    rideOverFallenSlabs(race, kart);
    takeTheTow(race, kart, dt);
    useTheHeldItem(race, kart, input, dt);
    turnTheTileOver(race, kart, dt);
    burnBoost(kart, dt); turnTheSpin(kart, dt);
    for (const name of ['king', 'sand', 'hop', 'flat']) run(kart, name, dt);
    if (!kart.finished) countTheLap(race, kart);
  }
  if (race.clock < 0) return;
  bumpAndShove(race);
  letTheRunsFall(race, dt); standApexTilesUp(race, dt);
  driveThroughBoxes(race, dt); moveTheThings(race, dt);
  for (const cut of race.shortcuts) run(cut, 'away', dt);
  workOutThePlaces(race);
  lastPlacePicksTheRule(race, player, dt);
}
