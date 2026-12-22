// Karts are solid. The heavier one gives less ground, and nobody spins for a bump.
import { tellEveryone } from '../race/tell-everyone.js';
import { hitOnce } from './one-hit-one-spin.js';

const REACH = 2.15;
export function bumpAndShove(race) {
  const karts = race.karts;
  for (let i = 0; i < karts.length; i++) for (let j = i + 1; j < karts.length; j++) {
    const a = karts[i], b = karts[j];
    if (a.fly || b.fly) continue;
    const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
    if (d >= REACH || d < 0.001) continue;
    if (a.king > 0 && b.king <= 0) hitOnce(race, b, 'KING', a); else if (b.king > 0 && a.king <= 0) hitOnce(race, a, 'KING', b);
    const over = REACH - d, share = b.racer.weight / (a.racer.weight + b.racer.weight), nx = dx / d, nz = dz / d;
    a.x -= nx * over * share; a.z -= nz * over * share; b.x += nx * over * (1 - share); b.z += nz * over * (1 - share);
    const ahead = nx * Math.sin(a.course) + nz * Math.cos(a.course);
    if (Math.abs(ahead) > 0.6 && Math.abs(a.speed - b.speed) > 3) { const back = ahead > 0 ? a : b, front = ahead > 0 ? b : a; if (back.speed > front.speed) { const d2 = (back.speed - front.speed) * 0.35; back.speed -= d2; front.speed += d2 * 0.6; } }
    if (race.clock - (a.bumped ?? -9) > 0.5) { a.bumped = b.bumped = race.clock; tellEveryone(race, 'bump', a, { other: b }); }
  }
}
