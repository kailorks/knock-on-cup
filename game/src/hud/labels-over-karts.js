// Writes over the picture: a tag on each rival near you, an arrow on the gold tile, wind when you boost.
import * as THREE from '../../vendor/three.module.min.js';
import { heightAt } from '../worlds/rolling-ground.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { loopGap } from '../kit/small-sums.js';
import { secondsToLand } from '../rules/the-run-falls-ahead.js';
import { whoWillBeUnder } from '../rules/the-last-slab-lands.js';
import { HALF_ROAD } from '../tracks/road-measures.js';

const at = new THREE.Vector3();
export function labelsOverKarts(canvas) {
  const c = canvas.getContext('2d'), fit = () => { canvas.width = innerWidth; canvas.height = innerHeight; }; addEventListener('resize', fit); fit();
  const place = (camera, x, y, z) => { at.set(x, y, z).project(camera); return at.z > 1 || at.z < -1 ? null : { x: (at.x + 1) * canvas.width / 2, y: (1 - at.y) * canvas.height / 2 }; };
  const tag = (p, text, back, ink, size, pointer = true) => {
    c.font = `700 ${size}px "Passion One"`; const w = c.measureText(text).width + size * 0.7, h = size * 1.12, x = Math.max(w / 2 + 6, Math.min(canvas.width - w / 2 - 6, p.x)), y = Math.max(h + 8, p.y);
    c.fillStyle = '#1d2033'; c.beginPath(); c.roundRect(x - w / 2 - 3, y - h - 3, w + 6, h + 6, 8); c.fill(); if (pointer) { c.beginPath(); c.moveTo(x - 9, y + 2); c.lineTo(x + 9, y + 2); c.lineTo(x, y + 13); c.fill(); }
    c.fillStyle = back; c.beginPath(); c.roundRect(x - w / 2, y - h, w, h, 6); c.fill(); c.fillStyle = ink; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, x, y - h / 2 + size * 0.06);
  };
  const dark = (hex) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) < 150; };
  return {
    draw(race, camera, time, quiet = false) {
      c.clearRect(0, 0, canvas.width, canvas.height); if (quiet) return;
      const me = race.player, L = race.track.length;
      if (me.boost > 0) { c.strokeStyle = 'rgba(255,255,255,.62)'; const cx = canvas.width / 2, cy = canvas.height * 0.42; for (let i = 0; i < 30; i++) { const a = i * 2.399 + Math.floor(time * 24) * 0.7, r = canvas.width * (0.36 + ((i * 37) % 17) / 90), e = r + canvas.width * 0.16; c.lineWidth = 2 + (i % 3); c.beginPath(); c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.72); c.lineTo(cx + Math.cos(a) * e, cy + Math.sin(a) * e * 0.72); c.stroke(); } }
      const threatened = new Set(), used = [];
      for (const run of race.runs) if (run.state === 'falling' && !run.opens) { const under = whoWillBeUnder(race, run, secondsToLand(run)); if (under) threatened.add(under); /* the seconds are written on the empty half of the road */ const q = besideTheLine(race.track.line, run.land - 5, under ? (under.side > 0 ? -4 : 4) : run.side * 2), gap = loopGap(me.s, run.land, L), p = gap > 0 && gap < 140 ? place(camera, q.x, heightAt(q.x, q.z) + 0.6, q.z) : null; if (p) { p.x = Math.max(canvas.width * 0.22, Math.min(canvas.width * 0.78, p.x)); const size = Math.max(28, Math.min(66, 1500 / gap)); c.font = `900 ${size}px "Passion One"`; c.textAlign = 'center'; c.lineWidth = size * 0.2; c.strokeStyle = '#1d2033'; c.lineJoin = 'round'; const words = secondsToLand(run).toFixed(1); c.strokeText(words, p.x, p.y); c.fillStyle = '#ffffff'; c.fillText(words, p.x, p.y); used.push({ x: p.x, y: p.y + size * 0.4 }); } }
      const seen = race.karts.filter((k) => k !== me && race.clock > 0.6).map((k) => ({ k, gap: k.covered - me.covered })).filter(({ gap }) => gap > -1.5 && gap < 95).sort((a, b) => Math.abs(a.gap) - Math.abs(b.gap)).slice(0, 6).filter((s, i) => i < 4 || threatened.has(s.k) || s.k.spin > 0).sort((a, b) => threatened.has(b.k) - threatened.has(a.k) || a.gap - b.gap);
      const mine = race.clock < 0 || (race.clock > 0.6 && seen.some(({ gap }) => Math.abs(gap) < 9)) ? place(camera, me.x, heightAt(me.x, me.z) + me.height + 3.9, me.z) : null; if (mine) used.push(mine);
      for (const { k, gap } of seen) {
        const p = place(camera, k.x, heightAt(k.x, k.z) + k.height + (k.king > 0 ? 5 : 3.7), k.z); if (!p || p.x < 0 || p.x > canvas.width) continue;
        const size = Math.round(Math.max(21, Math.min(36, 760 / Math.max(14, gap + 10)))); const crowds = used.some((u) => Math.abs(u.x - p.x) < 112 && Math.abs(u.y - p.y) < size * 1.25); if (crowds && !threatened.has(k)) continue; used.push(p); // a tag that would cover another is left off
        const spun = k.spin > 0; tag(p, spun ? `${k.racer.short} SPUN ONCE` : k.safe > 0 ? `${k.racer.short} SAFE ${k.safe.toFixed(1)}` : `${k.place} ${k.racer.short}`, threatened.has(k) || spun ? '#ff2d2d' : k.racer.colour, threatened.has(k) || spun || dark(k.racer.colour) ? '#ffffff' : '#1d2033', size);
      }
      if (mine) tag(mine, 'YOU', '#ffffff', '#1d2033', 30);
      for (const run of race.runs) { const gap = loopGap(me.s, run.from, L); if (run.state !== 'up' || gap < 3 || gap > 75 || me.place === 1) continue; const q = besideTheLine(race.track.line, run.from, run.side * HALF_ROAD), p = place(camera, q.x, heightAt(q.x, q.z) + 6, q.z); if (p) tag(p, 'CLIP ME', '#ffc21a', '#1d2033', Math.max(22, Math.min(34, 900 / gap))); }
    },
  };
}
