// Your own best lap, pale and see-through.
import * as THREE from '../../vendor/three.module.min.js';
import { weld } from '../figures/build-from-parts.js';
import { kartBody } from '../figures/kart-body.js';
import { twelveFigures } from '../figures/twelve-figures.js';
import { heightAt } from '../worlds/rolling-ground.js';
export function ghostKart(racer) {
  const group = new THREE.Group(), paint = new THREE.MeshBasicMaterial({ color: '#dff6ff', transparent: true, opacity: 0.38, depthWrite: false }), body = new THREE.Mesh(weld(kartBody(racer)), paint), piece = new THREE.Mesh(weld(twelveFigures[racer.key](racer)), paint);
  piece.position.set(0, 0.6, -0.12); group.add(body, piece); group.scale.setScalar(1.22);
  return { group, put(p) { group.visible = Boolean(p); if (p) { group.position.set(p.x, heightAt(p.x, p.z) + 0.12, p.z); group.rotation.y = p.turn; } } };
}
