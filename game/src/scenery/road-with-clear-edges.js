// The road: dark, with a white line down both sides, striped kerbs at the corners and a worn groove where the quick line runs.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, SHORTCUT_HALF, VERGE } from '../tracks/road-measures.js';
import { loopGap } from '../kit/small-sums.js';
import { toon } from '../view/toon-paint.js';
import { bandedRibbon, ribbon } from './ribbon-along-the-line.js';

function add(group, geometry, colour, lift, more = {}) {
  const mesh = new THREE.Mesh(geometry, toon({ color: colour ?? '#fff', vertexColors: !colour, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -lift, polygonOffsetUnits: -lift * 2, ...more }));
  mesh.receiveShadow = true; group.add(mesh); return mesh;
}
export function roadWithClearEdges(track, world) {
  const group = new THREE.Group(), { line, corners } = track, wide = HALF_ROAD + VERGE, L = line.length;
  add(group, ribbon(line, () => [-wide, wide], 0.05, { step: 3, across: 6 }), world.verge, 1);
  for (const cut of track.shortcuts) add(group, ribbon(cut.line, () => [-SHORTCUT_HALF - 0.8, SHORTCUT_HALF + 0.8], 0.07, { across: 3 }), world.verge, 2);
  for (const cut of track.shortcuts) { add(group, ribbon(cut.line, () => [-SHORTCUT_HALF, SHORTCUT_HALF], 0.09, { across: 3 }), world.road, 3); for (const e of [-1, 1]) add(group, bandedRibbon(cut.line, () => [e * SHORTCUT_HALF - 0.16, e * SHORTCUT_HALF + 0.16], 0.12, ['#ffffff', world.banner], 3), null, 4); }
  add(group, ribbon(line, () => [-HALF_ROAD, HALF_ROAD], 0.1, { across: 6 }), world.road, 4);
  add(group, ribbon(line, (s) => { const m = track.quick.sideAt(s); return [m - 1.5, m + 1.5]; }, 0.12, { step: 3, across: 2 }), '#000000', 5, { transparent: true, opacity: 0.13 });
  for (const e of [-1, 1]) add(group, ribbon(line, () => [e * (HALF_ROAD - 0.32) - 0.17, e * (HALF_ROAD - 0.32) + 0.17], 0.13), world.line, 6);
  add(group, ribbon(line, (s) => (s % 12 < 5 ? [-0.13, 0.13] : null), 0.13, { step: 1 }), world.line, 6, { transparent: true, opacity: 0.75 });
  const kerbed = (side) => (s) => (corners.some((c) => { const mid = loopGap(c.apex, s, L), half = Math.max(12, loopGap(c.from, c.to, L) / 2 + 4); return Math.abs(mid) < half && (c.way === side || Math.abs(mid) > half * 0.35); }) ? [side * (HALF_ROAD - 0.05), side * (HALF_ROAD + 1.0)] : null);
  for (const side of [-1, 1]) add(group, bandedRibbon(line, kerbed(side), (s, a) => 0.13 + 0.12 * (side > 0 ? a : 1 - a), world.kerb, 2.4, { step: 1.2 }), null, 6);
  return group;
}
