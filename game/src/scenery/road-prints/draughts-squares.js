import { grainDice } from './wood-grain.js';
export function draughtsSquares(c, w, h) {
  const dice = grainDice(7), n = 4, rows = 8, a = w / n, b = h / rows; for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { c.fillStyle = (x + y) % 2 ? '#a02a3c' : '#333c63'; c.fillRect(x * a, y * b, a, b); c.strokeStyle = 'rgba(255,255,255,.13)'; c.lineWidth = 5; c.strokeRect(x * a + 6, y * b + 6, a - 12, b - 12); }
  for (let i = 0; i < 900; i++) { const side = dice() < 0.5, x = dice() ** 2.4 * w * 0.3, r = dice.between(3, 15); c.fillStyle = `rgba(240,248,255,${dice.between(0.1, 0.5)})`; c.beginPath(); c.arc(side ? x : w - x, dice() * h, r, 0, 7); c.fill(); }
  return { long: 30, rough: 0.42 };
}
