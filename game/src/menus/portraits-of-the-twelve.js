// Photographs each racer once, on a plain ground, for the menu.
import * as THREE from '../../vendor/three.module.min.js';
import { racerModel } from '../figures/racer-model.js';
import { twelveRacers } from '../racers/twelve-racers.js';
export function portraitsOfTheTwelve(size = 200) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }), scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1.12, 0.1, 60), sun = new THREE.DirectionalLight('#fff5df', 2.5), out = {};
  renderer.setSize(size * 1.12, size); sun.position.set(-4, 8, 7); scene.add(sun, new THREE.HemisphereLight('#ffffff', '#9db6e6', 1.6)); camera.position.set(-5.2, 4.6, 9.4); camera.lookAt(0, 1.35, 0);
  for (const racer of twelveRacers) { const model = racerModel(racer).whole; scene.add(model); renderer.render(scene, camera); out[racer.key] = renderer.domElement.toDataURL('image/png'); scene.remove(model); }
  renderer.dispose(); renderer.forceContextLoss(); return out;
}
