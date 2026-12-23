import { grainDice } from './wood-grain.js';
/** Blue and pale squares, waxed, with the names of the squares stamped in the corners. */
export function chessSquares(c, w, h) {
  const dice = grainDice(1), n = 4, rows = 8, a = w / n, b = h / rows;
  for (let y = 0; y < rows; y++) for (let x = 0; x < n; x++) {
    const dark = (x + y) % 2; c.fillStyle = dark ? '#2c4c86' : '#86a9d3'; c.fillRect(x * a, y * b, a, b);
    for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(255,255,255,${dice.between(0.01, dark ? 0.05 : 0.09)})`; c.fillRect(x * a + dice() * a * 0.9, y * b, dice.between(3, 16), b); }
    c.strokeStyle = dark ? 'rgba(255,255,255,.2)' : 'rgba(24,42,86,.28)'; c.lineWidth = 6; c.strokeRect(x * a + 8, y * b + 8, a - 16, b - 16);
    c.fillStyle = dark ? 'rgba(255,255,255,.34)' : 'rgba(24,42,86,.42)'; c.font = `900 ${Math.round(b * 0.2)}px "Passion One"`; c.textAlign = 'left'; c.textBaseline = 'top'; c.fillText(`${'cdef'[x]}${8 - y}`, x * a + 22, y * b + 20);
  }
  return { long: 30, rough: 0.34 };
}
