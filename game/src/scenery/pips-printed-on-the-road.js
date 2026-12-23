// The racing line, as ivory pips let into the road. The ones you run over burn gold behind you.
import * as THREE from '../../vendor/three.module.min.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
const IVORY = new THREE.Color('#fff4d8'), GOLD = new THREE.Color('#ffb01f').multiplyScalar(3.2), GLOWS = 2.6;
export function pipsPrintedOnTheRoad(track, pips) {
  const shape = new THREE.CircleGeometry(0.46, 22); shape.rotateX(-Math.PI / 2);
  const disc = (grow, colour, lift) => { const mesh = new THREE.InstancedMesh(grow === 1 ? shape : shape.clone().scale(grow, 1, grow), new THREE.MeshBasicMaterial({ color: colour, polygonOffset: true, polygonOffsetFactor: -7 - lift, polygonOffsetUnits: -14 - lift * 2 }), Math.max(1, pips.length)); mesh.frustumCulled = false; return mesh; };
  const rim = disc(1.34, '#2a1a16', 0), face = disc(1, '#ffffff', 1), group = new THREE.Group(), m = new THREE.Object3D(), c = new THREE.Color(); group.add(rim, face);
  pips.forEach((p, i) => { const at = besideTheLine(track.line, p.s, p.side); m.position.set(at.x, heightAt(at.x, at.z) + 0.15, at.z); m.updateMatrix(); rim.setMatrixAt(i, m.matrix); m.position.y += 0.02; m.updateMatrix(); face.setMatrixAt(i, m.matrix); face.setColorAt(i, IVORY); });
  return { group, draw(clock) { pips.forEach((p, i) => face.setColorAt(i, c.copy(IVORY).lerp(GOLD, Math.max(0, 1 - (clock - p.lit) / GLOWS)))); face.instanceColor.needsUpdate = true; } };
}
