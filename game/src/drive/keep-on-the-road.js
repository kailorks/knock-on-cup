// Finds where the kart is, on the road, on the verge or in a shortcut lane, and holds it inside the fence.
import { HALF_ROAD, SHORTCUT_HALF, VERGE } from '../tracks/road-measures.js';
import { whereOnTheLine } from '../tracks/where-on-the-line.js';
import { turnBetween, wrap } from '../kit/small-sums.js';
import { TOP_SPEED } from './steer-and-roll.js';
import { breakTheTileWall } from '../rules/shortcut-behind-the-tile-wall.js';
import { bridgeIsDown, turnedBackAtTheDitch } from '../rules/shortcut-over-the-slab-bridge.js';
import { tellEveryone } from '../race/tell-everyone.js';

function leanOnTheFence(race, kart, line, at, limit) {
  const over = Math.abs(at.side) - limit, way = Math.sign(at.side), i = at.index;
  kart.x += line.tz[i] * way * over; kart.z -= line.tx[i] * way * over;
  const along = Math.atan2(line.tx[i], line.tz[i]), into = turnBetween(along, kart.course);
  if (-into * way > 0.02) { kart.course -= into * 0.35; kart.speed *= 1 - Math.min(0.06, Math.abs(into) * 0.09); if (race.clock - kart.scraped > 0.35) { kart.scraped = race.clock; tellEveryone(race, 'scrape', kart); } }
  at.side = way * limit;
}

export function keepOnTheRoad(race, kart) {
  const line = race.track.line, at = whereOnTheLine(line, kart.x, kart.z, kart.index);
  kart.wasS = kart.s;
  if (kart.lane) return followTheLane(race, kart, at);
  if (Math.abs(at.side) > HALF_ROAD + 0.4) for (const cut of race.shortcuts) {
    if (Math.sign(at.side) !== cut.side) continue;
    const lane = whereOnTheLine(cut.line, kart.x, kart.z);
    if (lane.away > SHORTCUT_HALF + 1.2 || lane.s > cut.gateAt + 6) continue;
    kart.lane = cut; kart.laneIndex = lane.index;
    return followTheLane(race, kart, at);
  }
  if (Math.abs(at.side) > HALF_ROAD + VERGE - 0.9) leanOnTheFence(race, kart, line, at, HALF_ROAD + VERGE - 0.9);
  kart.verge = Math.abs(at.side) > HALF_ROAD + 0.3;
  kart.index = at.index; kart.s = at.s; kart.side = at.side;
}

function followTheLane(race, kart, onRoad) {
  const cut = kart.lane, lane = whereOnTheLine(cut.line, kart.x, kart.z, kart.laneIndex), was = cut.line.step * kart.laneIndex;
  const nearEnd = lane.s > cut.line.length * 0.5, offRoad = Math.abs(onRoad.side) > HALF_ROAD + 0.2;
  if (was < cut.gateAt && lane.s >= cut.gateAt) {
    if (cut.kind === 'wall') breakTheTileWall(race, kart, cut);
    else if (!bridgeIsDown(race, cut) && !kart.fly) { turnedBackAtTheDitch(race, kart); const i = lane.index; kart.x -= cut.line.tx[i] * 2.5; kart.z -= cut.line.tz[i] * 2.5; }
  }
  if (Math.abs(lane.side) > SHORTCUT_HALF - 0.6 && offRoad) leanOnTheFence(race, kart, cut.line, lane, SHORTCUT_HALF - 0.6);
  kart.laneIndex = lane.index; kart.verge = false; kart.side = lane.side;
  kart.s = wrap(cut.from + (lane.s / cut.line.length) * cut.round, race.track.length);
  const back = Math.abs(whereOnTheLine(race.track.line, kart.x, kart.z).side);
  if (back < HALF_ROAD + 0.1 || lane.s >= cut.line.length - 1) {
    const real = whereOnTheLine(race.track.line, kart.x, kart.z);
    kart.lane = null; kart.index = real.index; kart.s = real.s; kart.side = real.side;
    if (nearEnd) { kart.count.shortcuts++; kart.won.cut += cut.saved / TOP_SPEED; tellEveryone(race, 'shortcut', kart, { cut }); }
  }
}
