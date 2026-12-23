// A board on two pencils stands where a shortcut leaves the road. The hidden one says there is nothing to see, until you have been through it.
import * as THREE from '../../vendor/three.module.min.js';
import { HALF_ROAD } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { cone, drum, tileShape, weld } from '../figures/build-from-parts.js';
import { solidMesh } from '../look/lacquer-paint.js';
import { printOnCanvas } from './print-on-canvas.js';

const post = (x) => [[drum(0.26, 0.26, 5.4, 6), '#ffcf1a', x, 2.7, 0], [cone(0.27, 0.8, 6), '#f4d3a0', x, 5.8, 0], [cone(0.1, 0.3, 6), '#23263a', x, 6.1, 0]];
const words = (big, small, back) => (c, w, h) => { c.fillStyle = back; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff6e2'; c.lineWidth = 12; c.strokeRect(14, 14, w - 28, h - 28); c.fillStyle = '#fff6e2'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '900 118px "Passion One"'; c.fillText(big, w / 2, h * 0.36); c.font = '700 92px "Passion One"'; c.fillStyle = '#ffd23f'; c.fillText(small, w / 2, h * 0.74); };
export function signsAtTheShortcuts(track, cuts) {
  const group = new THREE.Group(), signs = cuts.map((cut) => {
    const p = besideTheLine(track.line, cut.from + 1, cut.side * (HALF_ROAD + 2.4)), sign = solidMesh(weld([...post(-2.1), ...post(2.1), [tileShape(6.2, 3, 0.26, 0.3), '#7a4326', 0, 3.3, -0.3]]), 0.05), saves = `SAVES ${(cut.saved / 33).toFixed(1)} S`;
    const known = printOnCanvas(640, 300, words('SHORTCUT', saves, '#17803d'), { repeat: false }).print, coy = printOnCanvas(640, 300, words('NOTHING', 'THIS WAY', '#7a4326'), { repeat: false }).print, face = new THREE.Mesh(new THREE.PlaneGeometry(5.9, 2.75), new THREE.MeshBasicMaterial({ map: known })); face.rotation.y = Math.PI; face.position.set(0, 4.8, -0.46); sign.add(face);
    sign.position.set(p.x, heightAt(p.x, p.z), p.z); sign.rotation.y = p.course + cut.side * 0.18; group.add(sign); return { cut, face, known, coy };
  });
  return { group, draw(found) { for (const { cut, face, known, coy } of signs) face.material.map = found || cut.kind === 'bridge' ? known : coy; } };
}
