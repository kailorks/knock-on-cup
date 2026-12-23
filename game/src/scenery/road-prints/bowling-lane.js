// Maple boards with the aiming arrows of a bowling lane.
import { grainDice, plank } from './wood-grain.js';
export function bowlingLane(c, w, h) {
  const dice = grainDice(8), n = 13, a = w / n; for (let x = 0; x < n; x++) for (let y = -1; y < 2; y++) plank(c, x * a, (y + ((x * 0.61) % 1)) * h, a, h, ['#d8a163', '#cf955a', '#dfac70'][x % 3], dice, true);
  c.fillStyle = 'rgba(60,24,6,.45)'; for (let x = 1; x < n; x++) c.fillRect(x * a - 1.5, 0, 3, h);
  c.fillStyle = '#5a2412'; for (let i = -3; i <= 3; i++) { const x = w / 2 + i * w / 8, y = h * 0.3 + Math.abs(i) * 88; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 30, y + 150); c.lineTo(x, y + 116); c.lineTo(x - 30, y + 150); c.fill(); }
  for (let i = -4; i <= 4; i++) if (i) { c.beginPath(); c.arc(w / 2 + i * w / 11, h * 0.76, 13, 0, 7); c.fill(); }
  return { long: 36, rough: 0.22 };
}
