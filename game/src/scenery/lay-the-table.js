// Builds one whole circuit to look at.
import * as THREE from '../../vendor/three.module.min.js';
import { patternedGround } from './patterned-ground.js';
import { roadWithClearEdges } from './road-with-clear-edges.js';
import { kerbsOfPaintedBlocks } from './kerbs-of-painted-blocks.js';
import { rulersDownBothSides } from './rulers-down-both-sides.js';
import { skyOverTheTable } from './sky-over-the-table.js';
import { thingsAtTheEdgeOfTheTable } from './things-at-the-edge-of-the-table.js';
import { scatterBigPieces } from './scatter-big-pieces.js';
import { startAndFinishArch } from './start-and-finish-arch.js';
import { pawnsInTheStand } from './pawns-in-the-stand.js';
import { clearGround } from './clear-ground.js';
import { crowdsAtTheCorners } from './crowds-at-the-corners.js';
import { flagsBetweenPencils } from './flags-between-pencils.js';
import { tuftsOnTheBoard } from './tufts-on-the-board.js';
import { dominoRunsThatFall } from './domino-runs-that-fall.js';
import { apexTilesToClip } from './apex-tiles-to-clip.js';
import { wallOfTilesAcrossTheLane } from './wall-of-tiles-across-the-lane.js';
import { pipsPrintedOnTheRoad } from './pips-printed-on-the-road.js';
import { signsAtTheShortcuts } from './signs-at-the-shortcuts.js';
import { boxesAndThings } from './boxes-and-things.js';

export function layTheTable(race, world) {
  const table = new THREE.Group(), { track } = race, sky = skyOverTheTable(world), isClear = clearGround(track);
  const arch = startAndFinishArch(track, world), crowd = pawnsInTheStand(track, world), corners = crowdsAtTheCorners(track, world, isClear), runs = dominoRunsThatFall(track, race.shortcuts, race.runs), apex = apexTilesToClip(track, race.apexTiles), wall = wallOfTilesAcrossTheLane(race.shortcuts, world), boxes = boxesAndThings(track, race.boxes), pips = pipsPrintedOnTheRoad(track, race.linePips), signs = signsAtTheShortcuts(track, race.shortcuts);
  table.add(sky, thingsAtTheEdgeOfTheTable(world), patternedGround(world, 460), roadWithClearEdges(track, world), kerbsOfPaintedBlocks(track, world), rulersDownBothSides(track, world), scatterBigPieces(track, world, isClear, corners.stands), flagsBetweenPencils(track, world, isClear), tuftsOnTheBoard(track, world, isClear, [...corners.stands, ...crowd.seats]), corners.group, arch.group, crowd.group, runs.group, apex.group, wall.group, boxes.group, pips.group, signs.group);
  return { table, sky, arch, crowd, corners, runs, apex, wall, boxes, pips, signs };
}
