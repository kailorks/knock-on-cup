// Past the edge of the table is somebody's room: papered walls, windows, shelves of other games, a lamp or two. It is painted once and always a little out of focus.
import * as THREE from '../../vendor/three.module.min.js';
import { seededDice } from '../kit/seeded-dice.js';
import { printOnCanvas } from './print-on-canvas.js';

const FAR = 1000, FLOOR = -150, CEILING = 780, SMALL = 0.5; // painted at half size and stretched, which softens it for nothing
const tint = (hex, k) => `#${new THREE.Color(hex).multiplyScalar(k).getHexString()}`;
const furniture = {
  window(c, x, y, w, h, { glow, night }) {
    c.fillStyle = night ? '#1b2a55' : '#ffffff'; c.fillRect(x, y, w, h); const sky = c.createLinearGradient(0, y, 0, y + h); sky.addColorStop(0, night ? '#22346b' : '#bfe6ff'); sky.addColorStop(1, night ? '#5a4a8a' : '#ffffff'); c.fillStyle = sky; c.fillRect(x + 6, y + 6, w - 12, h - 12);
    c.fillStyle = '#fbf6ea'; c.fillRect(x + w / 2 - 4, y, 8, h); c.fillRect(x, y + h * 0.45, w, 8); c.lineWidth = 12; c.strokeStyle = '#fbf6ea'; c.strokeRect(x, y, w, h); void glow;
  },
  shelf(c, x, y, w, h, { wood }, dice) {
    c.fillStyle = tint(wood, 0.6); c.fillRect(x, y, w, h); const rows = 4, colours = ['#e8322e', '#2468e0', '#ffcf1a', '#1f9d55', '#7b3fd1', '#f58a1f', '#fff3d6', '#12b5b0', '#ff6fa8'];
    for (let r = 0; r < rows; r++) { const top = y + (r * h) / rows, deep = h / rows - 7; let at = x + 6; while (at < x + w - 14) { const wide = dice.between(9, 34), high = deep * dice.between(0.55, 0.95); c.fillStyle = dice.pick(colours); c.fillRect(at, top + deep - high, Math.min(wide, x + w - 8 - at), high); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(at + 2, top + deep - high * 0.7, Math.min(wide, x + w - 8 - at) - 4, 6); at += wide + 2; } c.fillStyle = tint(wood, 1.15); c.fillRect(x, top + deep, w, 7); }
  },
  picture(c, x, y, w, h, room, dice) { c.fillStyle = '#d8b04a'; c.fillRect(x, y, w, h * 0.6); c.fillStyle = '#fff6e2'; c.fillRect(x + 7, y + 7, w - 14, h * 0.6 - 14); c.fillStyle = dice.pick(['#e8322e', '#2468e0', '#1f9d55', '#7b3fd1']); c.beginPath(); c.arc(x + w / 2, y + h * 0.3, h * 0.16, 0, 7); c.fill(); },
  lamp(c, x, y, w, h, { glow }) { const g = c.createRadialGradient(x + w / 2, y + h * 0.4, 6, x + w / 2, y + h * 0.4, w * 1.1); g.addColorStop(0, glow); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(x - w, y - h * 0.4, w * 3, h * 1.6); c.fillStyle = '#fff4cf'; c.beginPath(); c.moveTo(x + w * 0.3, y + h * 0.18); c.lineTo(x + w * 0.7, y + h * 0.18); c.lineTo(x + w * 0.9, y + h * 0.5); c.lineTo(x + w * 0.1, y + h * 0.5); c.fill(); c.fillStyle = '#3a2417'; c.fillRect(x + w / 2 - 4, y + h * 0.5, 8, h * 0.7); },
  plant(c, x, y, w, h, room, dice) { c.fillStyle = '#c8643a'; c.fillRect(x + w * 0.3, y + h * 0.72, w * 0.4, h * 0.34); for (let i = 0; i < 26; i++) { c.fillStyle = dice.pick(['#2f7d45', '#3f9d56', '#256a3a', '#58b36a']); c.beginPath(); const a = dice.between(-1.3, 1.3); c.ellipse(x + w / 2 + Math.sin(a) * w * 0.34 * dice.between(0.5, 1.2), y + h * dice.between(0.12, 0.7), 9, 34, a, 0, 7); c.fill(); } },
};
function paint(world) {
  return (c, wide_, high_) => {
    c.scale(SMALL, SMALL); const w = wide_ / SMALL, h = high_ / SMALL, { room } = world, dice = seededDice(world.key.length * 313 + 11), base = h * 0.83;
    const wall = c.createLinearGradient(0, 0, 0, base); wall.addColorStop(0, tint(room.wall, room.night ? 0.45 : 0.86)); wall.addColorStop(1, room.wall); c.fillStyle = wall; c.fillRect(0, 0, w, h);
    c.globalAlpha = 0.16; c.fillStyle = room.low; for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 11, base); c.globalAlpha = 1;
    const kinds = room.night ? ['shelf', 'lamp', 'picture', 'window', 'shelf', 'lamp', 'picture', 'shelf'] : ['window', 'shelf', 'plant', 'window', 'picture', 'shelf', 'window', 'lamp'], many = 16, wide = w / many;
    for (let i = 0; i < many; i++) { const kind = kinds[(i + world.key.length) % kinds.length], high = kind === 'window' ? h * 0.62 : kind === 'shelf' ? h * 0.6 : h * 0.42; furniture[kind](c, i * wide + wide * 0.1, base - high - (kind === 'shelf' || kind === 'plant' ? 0 : h * 0.08), wide * (kind === 'shelf' || kind === 'window' ? 0.82 : 0.6), high, room, dice); }
    c.fillStyle = room.low; c.fillRect(0, base, w, h - base); c.fillStyle = tint(room.low, 0.8); c.fillRect(0, base, w, 7);
    if (room.night) for (let i = 0; i < 60; i++) { c.globalAlpha = dice.between(0.08, 0.4); c.fillStyle = dice.pick([room.glow, '#ffe6b0', '#ffffff', world.far[0]]); c.beginPath(); c.arc(dice() * w, dice.between(h * 0.1, base), dice.between(5, 17), 0, 7); c.fill(); }
    c.globalAlpha = 1;
  };
}
export function theRoomBeyond(world) {
  const group = new THREE.Group(), { print } = printOnCanvas(4096 * SMALL, 700 * SMALL, paint(world)), wall = new THREE.Mesh(new THREE.CylinderGeometry(FAR, FAR, CEILING - FLOOR, 64, 1, true), new THREE.MeshBasicMaterial({ map: print, side: THREE.BackSide, fog: false, depthWrite: false })); print.repeat.x = -1;
  wall.position.y = (CEILING + FLOOR) / 2; wall.renderOrder = -10;
  const ceiling = new THREE.Mesh(new THREE.CircleGeometry(FAR, 48), new THREE.MeshBasicMaterial({ color: tint(world.room.wall, world.room.night ? 0.4 : 0.9), side: THREE.DoubleSide, fog: false, depthWrite: false })); ceiling.rotation.x = Math.PI / 2; ceiling.position.y = CEILING; ceiling.renderOrder = -11;
  const table = new THREE.Mesh(new THREE.CircleGeometry(FAR, 48), new THREE.MeshBasicMaterial({ color: tint(world.room.wood, 1), fog: false, depthWrite: false })); table.rotation.x = -Math.PI / 2; table.position.y = -14; table.renderOrder = -9;
  group.add(wall, ceiling, table); return group;
}
