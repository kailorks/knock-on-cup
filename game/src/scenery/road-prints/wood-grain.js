// Boards of wood, drawn plank by plank. Several roads are laid with them.
import { seededDice } from '../../kit/seeded-dice.js';
export function plank(c, x, y, w, h, colour, dice, along = true) {
  c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = colour; c.fillRect(x, y, w, h);
  const shade = dice.between(-0.13, 0.13); c.fillStyle = shade > 0 ? `rgba(255,236,200,${shade})` : `rgba(40,16,4,${-shade})`; c.fillRect(x, y, w, h);
  for (let i = 0; i < 26; i++) { const t = dice() * (along ? w : h), wave = dice.between(2, 9), bend = dice.between(0, 6); c.strokeStyle = dice() < 0.6 ? `rgba(50,20,4,${dice.between(0.05, 0.2)})` : `rgba(255,232,190,${dice.between(0.04, 0.14)})`; c.lineWidth = dice.between(1, 4); c.beginPath(); for (let k = 0; k <= 12; k++) { const u = (k / 12) * (along ? h : w), off = t + Math.sin(k * 0.8 + bend) * wave; if (along) c.lineTo(x + off, y + u); else c.lineTo(x + u, y + off); } c.stroke(); }
  c.restore();
}
export const grainDice = (n) => seededDice(n * 7919 + 3);
