// The road: printed with its own game, an ivory edge down both sides, and painted blocks for kerbs at the corners.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, SHORTCUT_HALF, VERGE } from '../tracks/road-measures.js';
import { matte } from '../look/lacquer-paint.js';
import { printOnCanvas } from './print-on-canvas.js';
import { bandedRibbon, ribbon } from './ribbon-along-the-line.js';
import { whatTheRoadIsMadeOf } from './road-prints/what-the-road-is-made-of.js';

function add(group, geometry, colour, lift, more = {}) {
  const mesh = new THREE.Mesh(geometry, matte({ color: colour ?? '#fff', vertexColors: !colour, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -lift, polygonOffsetUnits: -lift * 2, ...more }));
  mesh.receiveShadow = true; group.add(mesh); return mesh;
}
export function roadWithClearEdges(track, world) {
  const group = new THREE.Group(), { line } = track, wide = HALF_ROAD + VERGE, { print, long, rough } = printOnCanvas(1024, 2048, whatTheRoadIsMadeOf[world.key]);
  add(group, ribbon(line, () => [-wide, wide], 0.05, { step: 3, across: 6 }), world.verge, 1);
  for (const cut of track.shortcuts) add(group, ribbon(cut.line, () => [-SHORTCUT_HALF - 0.8, SHORTCUT_HALF + 0.8], 0.07, { across: 3 }), world.verge, 2);
  for (const cut of track.shortcuts) { add(group, ribbon(cut.line, () => [-SHORTCUT_HALF, SHORTCUT_HALF], 0.09, { across: 3, stretch: long / 2 }), '#ffffff', 3, { map: print, roughness: rough }); for (const e of [-1, 1]) add(group, bandedRibbon(cut.line, () => [e * SHORTCUT_HALF - 0.2, e * SHORTCUT_HALF + 0.2], 0.12, ['#fff6e2', world.banner], 3), null, 4); }
  const laps = Math.round(line.length / long); // a whole number of prints, so the pattern meets itself at the line
  add(group, ribbon(line, () => [-HALF_ROAD, HALF_ROAD], 0.1, { across: 6, step: 1.5, stretch: line.length / laps }), '#ffffff', 4, { map: print, roughness: rough, envMapIntensity: 1.1 });
  for (const e of [-1, 1]) add(group, ribbon(line, () => [e * (HALF_ROAD - 0.22) - 0.3, e * (HALF_ROAD - 0.22) + 0.3], 0.14), '#fff6e2', 6, { roughness: 0.45 });
  return group;
}
