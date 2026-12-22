// Lays the board: a rolling plane printed with the world's pattern.
import * as THREE from '../../vendor/three.module.min.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { toon } from '../view/toon-paint.js';

const prints = {
  checks(c, n) { c.fillRect(0, 0, n / 2, n / 2); c.fillRect(n / 2, n / 2, n / 2, n / 2); return 34; },
  diamonds(c, n) { for (const [x, y] of [[0.25, 0.25], [0.75, 0.75]]) { c.beginPath(); c.moveTo(x * n, (y - 0.2) * n); c.lineTo((x + 0.15) * n, y * n); c.lineTo(x * n, (y + 0.2) * n); c.lineTo((x - 0.15) * n, y * n); c.fill(); } return 40; },
  waves(c, n) { c.lineWidth = n * 0.035; c.strokeStyle = c.fillStyle; for (let y = 0; y < 4; y++) { c.beginPath(); for (let x = 0; x <= n; x += 4) c.lineTo(x, (y + 0.5) * n / 4 + Math.sin((x / n) * Math.PI * 4 + y * 2) * n * 0.035); c.stroke(); } return 46; },
  jigsaw(c, n) {
    c.lineWidth = n * 0.022; c.strokeStyle = c.fillStyle; const h = n / 2;
    for (const o of [0, h]) for (const p of [0, h]) for (const flip of [false, true]) { c.beginPath(); const k = (o + p) % n ? 1 : -1, d = (x, y) => (flip ? [o + y * k, p + x] : [p + x, o + y * k]); c.moveTo(...d(0, 0)); c.lineTo(...d(h * 0.38, 0)); c.bezierCurveTo(...d(h * 0.28, h * 0.26), ...d(h * 0.72, h * 0.26), ...d(h * 0.62, 0)); c.lineTo(...d(h, 0)); c.stroke(); }
    c.globalAlpha = 0.35; c.fillRect(0, 0, h, h); c.fillRect(h, h, h, h); c.globalAlpha = 1; return 44;
  },
  points(c, n) { for (let i = 0; i < 2; i++) { c.beginPath(); c.moveTo((i * 0.5) * n, n); c.lineTo((i * 0.5 + 0.25) * n, n * 0.08); c.lineTo((i * 0.5 + 0.5) * n, n); if (i) c.globalAlpha = 0.35; c.fill(); c.globalAlpha = 1; } return 60; },
  baize(c, n) { for (let i = 0; i < 8; i += 2) c.fillRect((i / 8) * n, 0, n / 8, n); c.strokeStyle = 'rgba(255,255,255,.75)'; c.lineWidth = n * 0.012; c.strokeRect(-9, n * 0.5, n + 18, n); c.beginPath(); c.arc(n / 2, n * 0.5, n * 0.17, 0, Math.PI); c.stroke(); return 96; },
  planks(c, n) { for (let i = 0; i < 4; i += 2) c.fillRect((i / 4) * n, 0, n / 4, n); c.globalAlpha = 0.6; for (let i = 0; i < 4; i++) c.fillRect((i / 4) * n, ((i * 0.37) % 1) * n, n / 4, 5); c.globalAlpha = 1; return 26; },
};

export function patternedGround(world, reach) {
  const n = 512, sheet = document.createElement('canvas'); sheet.width = sheet.height = n;
  const c = sheet.getContext('2d'); c.fillStyle = world.ground[0]; c.fillRect(0, 0, n, n); c.fillStyle = world.ground[1];
  const metres = prints[world.pattern](c, n), print = new THREE.CanvasTexture(sheet);
  print.wrapS = print.wrapT = THREE.RepeatWrapping; print.colorSpace = THREE.SRGBColorSpace; print.anisotropy = 8;
  const size = reach * 2, cells = Math.round(size / 7), plane = new THREE.PlaneGeometry(size, size, cells, cells); plane.rotateX(-Math.PI / 2);
  const p = plane.attributes.position, uv = plane.attributes.uv;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i); p.setY(i, heightAt(x, z)); uv.setXY(i, x / metres, z / metres); }
  plane.computeVertexNormals();
  const ground = new THREE.Mesh(plane, toon({ map: print })); ground.receiveShadow = true;
  return ground;
}
