// The rail of a billiard table: mahogany, brass lines, mother-of-pearl diamonds.
import { grainDice, plank } from './wood-grain.js';
export function inlaidMahogany(c, w, h) {
  const dice = grainDice(6), n = 7, a = w / n; for (let x = 0; x < n; x++) for (let y = -1; y < 2; y++) plank(c, x * a, (y + ((x * 0.37) % 1)) * h, a, h, ['#8a4426', '#7a3a20', '#944d2c'][x % 3], dice, true);
  c.fillStyle = 'rgba(30,10,2,.5)'; for (let x = 1; x < n; x++) c.fillRect(x * a - 2, 0, 4, h);
  c.fillStyle = '#d8b04a'; for (const x of [100, w - 108]) c.fillRect(x, 0, 8, h);
  for (let y = 0; y < 5; y++) for (const x of [186, w - 186]) { const cy = (y + 0.5) * h / 5; c.beginPath(); c.moveTo(x, cy - 92); c.lineTo(x + 34, cy); c.lineTo(x, cy + 92); c.lineTo(x - 34, cy); c.closePath(); c.fillStyle = '#efe6d2'; c.fill(); c.strokeStyle = '#d8b04a'; c.lineWidth = 6; c.stroke(); }
  return { long: 30, rough: 0.3 };
}
