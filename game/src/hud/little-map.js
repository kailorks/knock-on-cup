// The circuit from above: runs in red, slabs hatched, shortcuts dotted once you have found them.
import { besideTheLine } from '../tracks/measure-the-line.js';
export function boundsOf(line) { let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; for (let i = 0; i < line.n; i += 3) { a = Math.min(a, line.x[i]); b = Math.min(b, line.z[i]); c = Math.max(c, line.x[i]); d = Math.max(d, line.z[i]); } return { a, b, c, d }; }
export const outline = (line, every = 5) => { let p = ''; for (let i = 0; i < line.n; i += every) p += `${i ? 'L' : 'M'}${line.x[i].toFixed(1)} ${line.z[i].toFixed(1)}`; return line.closed ? `${p}Z` : p; };

export function littleMap(canvas) {
  const c = canvas.getContext('2d');
  return (race, found) => {
    const { line } = race.track, W = canvas.width, H = canvas.height, b = boundsOf(line), k = Math.min((W - 44) / (b.c - b.a), (H - 44) / (b.d - b.b)), ox = (W - (b.c - b.a) * k) / 2 - b.a * k, oy = (H - (b.d - b.b) * k) / 2 - b.b * k;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, W, H); c.setTransform(k, 0, 0, k, ox, oy); c.lineJoin = c.lineCap = 'round';
    const road = new Path2D(outline(line));
    c.strokeStyle = '#1d2033'; c.lineWidth = 17 / k; c.stroke(road); c.strokeStyle = '#ffffff'; c.lineWidth = 9 / k; c.stroke(road);
    race.shortcuts.forEach((cut) => { if (cut.kind === 'wall' && !found) return; c.setLineDash([5 / k, 7 / k]); c.strokeStyle = cut.kind === 'wall' ? '#22c55e' : '#ff8a1f'; c.lineWidth = 5 / k; c.stroke(new Path2D(outline(cut.line))); c.setLineDash([]); });
    for (const run of race.runs) { c.fillStyle = run.state === 'falling' ? '#ff2d2d' : '#ffb300'; const p = besideTheLine(line, run.from, 0); c.strokeStyle = '#1d2033'; c.lineWidth = 2.5 / k; c.beginPath(); c.arc(p.x, p.z, 6 / k, 0, 7); c.fill(); c.stroke(); if (!run.opens) { const q = besideTheLine(line, run.land, 0); c.fillStyle = '#e8322e'; c.save(); c.translate(q.x, q.z); c.rotate(-q.course); c.fillRect(-9 / k, -4.5 / k, 18 / k, 9 / k); c.restore(); } }
    const f = besideTheLine(line, 0); c.save(); c.translate(f.x, f.z); c.rotate(-f.course); c.fillStyle = '#1d2033'; c.fillRect(-12 / k, -3 / k, 24 / k, 6 / k); c.restore();
    for (const kart of [...race.order].reverse()) { const me = kart === race.player; c.fillStyle = kart.racer.colour; c.strokeStyle = me ? '#ffffff' : '#1d2033'; c.lineWidth = (me ? 4 : 2.5) / k; c.beginPath(); c.arc(kart.x, kart.z, (me ? 11 : 7) / k, 0, 7); c.fill(); c.stroke(); if (me) { c.strokeStyle = '#1d2033'; c.lineWidth = 2.5 / k; c.beginPath(); c.arc(kart.x, kart.z, 14 / k, 0, 7); c.stroke(); } }
  };
}
