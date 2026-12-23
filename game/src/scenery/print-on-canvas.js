// Draws a picture in code and hands it over as a texture that repeats.
import * as THREE from '../../vendor/three.module.min.js';
export function printOnCanvas(wide, high, draw, { repeat = true } = {}) {
  const sheet = document.createElement('canvas'); sheet.width = wide; sheet.height = high; const facts = draw(sheet.getContext('2d'), wide, high) ?? {}, print = new THREE.CanvasTexture(sheet);
  if (repeat) print.wrapS = print.wrapT = THREE.RepeatWrapping; print.colorSpace = THREE.SRGBColorSpace; print.anisotropy = 12; return { print, ...facts };
}
