// From a dozen hand-placed points to a circuit you can race: road, corners, racing line, shortcuts, runs and boxes.
import { smoothLoop } from './smooth-loop.js';
import { measureTheLine } from './measure-the-line.js';
import { startOnTheLongStraight } from './start-on-the-long-straight.js';
import { findTheCorners } from './find-the-corners.js';
import { theRacingLine } from './the-racing-line.js';
import { cutTheShortcuts } from './cut-the-shortcuts.js';
import { pipsAlongTheLine } from './pips-along-the-line.js';
import { placeTheRuns } from './place-the-runs.js';
import { setOutTileBoxes } from './set-out-tile-boxes.js';

export function layOutACircuit(circuit, backwards = false) {
  const hand = backwards ? [...circuit.points].reverse() : circuit.points;
  const loop = smoothLoop(hand), first = measureTheLine(loop, true);
  const turned = startOnTheLongStraight(loop, first.bend), line = measureTheLine(turned, true);
  const corners = findTheCorners(line, circuit.cornerNames), quick = theRacingLine(line), shortcuts = cutTheShortcuts(line);
  const runs = placeTheRuns(line, corners, shortcuts);
  return { circuit, backwards, line, length: line.length, straight: turned.straight, corners, quick, linePips: pipsAlongTheLine(line, corners, quick), shortcuts, runs, boxes: setOutTileBoxes(line, runs) };
}
