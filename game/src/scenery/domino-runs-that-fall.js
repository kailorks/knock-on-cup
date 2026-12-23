// Draws every run: small tiles growing into big ones, a gold one to clip, a slab at the end, and a hatched patch where it lands.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD, SHORTCUT_HALF, SLAB_LONG, SLAB_REACH } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { slabLean, tileLean } from '../rules/the-run-falls-ahead.js';
import { dominoTile } from '../figures/domino-tile.js';
import { cone, weld } from '../figures/build-from-parts.js';
import { solidCrowd, solidMesh, INK } from '../look/lacquer-paint.js';
import { ribbon } from './ribbon-along-the-line.js';

const faces = [[6, 5], [5, 4], [4, 3], [6, 4]], GOLD = new THREE.Color('#ffc21a'), IVORY = new THREE.Color('#ffffff'), GREY = new THREE.Color('#9aa3b8');
function hatch(colour) {
  const sheet = document.createElement('canvas'); sheet.width = 512; sheet.height = 256; const c = sheet.getContext('2d');
  c.fillStyle = colour; c.fillRect(0, 0, 512, 256); c.fillStyle = '#ffffff'; for (let i = -3; i < 9; i++) { c.beginPath(); c.moveTo(i * 80, 256); c.lineTo(i * 80 + 40, 256); c.lineTo(i * 80 + 168, 0); c.lineTo(i * 80 + 128, 0); c.fill(); }
  c.lineWidth = 26; c.strokeStyle = colour; c.strokeRect(13, 13, 486, 230); const t = new THREE.CanvasTexture(sheet); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

export function dominoRunsThatFall(track, cuts, runs) {
  const group = new THREE.Group(), m = new THREE.Object3D(); m.rotation.order = 'YXZ';
  const red = hatch('#e8322e');
  const drawn = runs.map((run, k) => {
    const crowd = solidCrowd(dominoTile(...faces[k % 4], { thick: 0.36, light: true, body: '#ffffff' }), run.tiles.length, 0.09, undefined, { inOnePlace: true }), spots = run.tiles.map((t) => ({ ...besideTheLine(track.line, t.s, t.side), ...t })); group.add(crowd.group);
    const slab = solidMesh(run.opens ? dominoTile(6, 6, { thick: 0.14 }) : dominoTile(6, 6, { thick: 0.17, body: '#e3221f', ink: '#fff6e2', edges: 6 }), 0.02), hold = new THREE.Group(); hold.rotation.order = 'YXZ'; hold.add(slab); group.add(hold);
    let patch = null;
    if (run.opens) {
      const cut = cuts.find((c) => c.kind === 'bridge'), p = besideTheLine(cut.line, cut.gateAt), wide = SHORTCUT_HALF * 2 + 1;
      hold.position.set(p.x, heightAt(p.x, p.z), p.z); hold.rotation.y = p.course; slab.scale.set(wide, 6, 6);
      const pit = new THREE.Mesh(ribbon(cut.line, () => [-SHORTCUT_HALF - 0.8, SHORTCUT_HALF + 0.8], 0.14, { from: cut.gateAt + 1, to: cut.gateAt + 10 }), new THREE.MeshBasicMaterial({ color: INK, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -9, polygonOffsetUnits: -18 })); group.add(pit);
    } else {
      const p = besideTheLine(track.line, run.land, run.side * (HALF_ROAD + 1.5)); hold.position.set(p.x, heightAt(p.x, p.z), p.z); hold.rotation.y = Math.atan2(run.side * p.tz, -run.side * p.tx); slab.scale.set(SLAB_LONG, (SLAB_REACH + 1.5) / 2, 9.5);
      const inner = run.side * (HALF_ROAD - SLAB_REACH), outer = run.side * (HALF_ROAD - 0.6);
      patch = new THREE.Mesh(ribbon(track.line, () => [Math.min(inner, outer), Math.max(inner, outer)], 0.17, { from: run.land - SLAB_LONG / 2, to: run.land + SLAB_LONG / 2, step: 1, across: 4, stretch: SLAB_LONG }), new THREE.MeshBasicMaterial({ map: red, transparent: true, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -9, polygonOffsetUnits: -18 })); group.add(patch);
    }
    const arrow = solidMesh(weld([[cone(0.75, 1.4, 4), '#ffc21a', 0, 0, 0, Math.PI]]), 0.07); arrow.position.set(spots[0].x, heightAt(spots[0].x, spots[0].z) + 4.6, spots[0].z); group.add(arrow);
    return { run, crowd, spots, hold, patch, arrow, drawn: '' };
  });
  return {
    group,
    draw(time, locked) {
      for (const one of drawn) {
        const { run, crowd, spots, hold, patch, arrow } = one, still = run.state === 'up' && !(run.wobble > 0) ? `up ${locked}` : ''; // a run that is only standing there is left alone
        if (!still || one.drawn !== still) spots.forEach((p, i) => {
          const lean = tileLean(run, i), shake = run.wobble > 0 ? Math.sin(time * 40 + i) * 0.06 * run.wobble : 0, gold = i === 0;
          m.position.set(p.x, heightAt(p.x, p.z) + lean * 0.12, p.z); m.rotation.set(lean * 1.36 + shake, p.course, 0); m.scale.set(p.wide * (gold ? 1.45 : 1), (p.tall / 2) * (gold ? 1.5 : 1), gold ? 1.3 : 0.75 + p.tall * 0.22); m.updateMatrix(); crowd.put(i, m.matrix);
          crowd.paint(i, gold ? (locked ? GREY : GOLD) : IVORY);
        });
        if (!still || one.drawn !== still) crowd.done(); one.drawn = still;
        const lean = slabLean(run); hold.rotation.x = lean * (Math.PI / 2 - 0.02); hold.scale.setScalar(1);
        if (patch) patch.material.opacity = run.state === 'falling' ? 0.72 + 0.28 * Math.sin(time * 26) : run.state === 'up' ? 0.42 : 0;
        arrow.visible = run.state === 'up' && !locked; arrow.position.y = heightAt(spots[0].x, spots[0].z) + 4.5 + Math.sin(time * 5) * 0.35; arrow.rotation.y = time * 2.5;
      }
    },
  };
}
