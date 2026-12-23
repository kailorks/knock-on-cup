import { grainDice } from './wood-grain.js';
export function chessSquares(c, w, h) {
  const dice = grainDice(1), n = 4, rows = 8, a = w / n, b = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) { c.fillStyle = (x + y) % 2 ? '#41618c' : '#56799f'; c.fillRect(x * a, y * b, a, b); for (let i = 0; i < 7; i++) { c.fillStyle = `rgba(255,255,255,${dice.between(0.01, 0.05)})`; c.fillRect(x * a + dice() * a * 0.9, y * b, dice.between(3, 16), b); } c.strokeStyle = 'rgba(255,255,255,.16)'; c.lineWidth = 5; c.strokeRect(x * a + 5, y * b + 5, a - 10, b - 10); }
  return { long: 30, rough: 0.4 };
}
