import { grainDice, plank } from './wood-grain.js';
export function pierPlanks(c, w, h) {
  const dice = grainDice(3), rows = 12, b = h / rows; c.fillStyle = '#3a2417'; c.fillRect(0, 0, w, h);
  for (let y = 0; y < rows; y++) { plank(c, 0, y * b + 4, w, b - 8, ['#a8703f', '#96623a', '#b57d49', '#8b5a36'][y % 4], dice, false); c.fillStyle = 'rgba(30,14,6,.75)'; for (const x of [70, 118, w - 70, w - 118]) { c.beginPath(); c.arc(x, y * b + b / 2, 9, 0, 7); c.fill(); } }
  return { long: 26, rough: 0.5 };
}
