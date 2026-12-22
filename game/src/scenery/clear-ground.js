// Is there room here? Nothing may stand on the road, in a shortcut, or where a slab comes down.
import { HALF_ROAD, SHORTCUT_HALF, VERGE } from '../tracks/road-measures.js';
import { whereOnTheLine } from '../tracks/where-on-the-line.js';
import { besideTheLine } from '../tracks/measure-the-line.js';

export function clearGround(track) {
  const { line } = track, landings = track.runs.map((r) => besideTheLine(line, r.land, r.side * (HALF_ROAD + VERGE)));
  return (x, z, room) => whereOnTheLine(line, x, z).away > HALF_ROAD + VERGE + room
    && track.shortcuts.every((c) => whereOnTheLine(c.line, x, z).away > SHORTCUT_HALF + 1.5 + room)
    && landings.every((p) => Math.hypot(p.x - x, p.z - z) > room + 7);
}
