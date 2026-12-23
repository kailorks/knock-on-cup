// Turns what just happened into dust, chips and a jolt of the camera.
import { HALF_ROAD } from '../tracks/road-measures.js';
import { besideTheLine } from '../tracks/measure-the-line.js';
import { heightAt } from '../worlds/rolling-ground.js';

const burst = (puffs, x, y, z, many, speed, more) => { for (let i = 0; i < many; i++) { const a = Math.random() * 6.283, v = speed * (0.4 + Math.random() * 0.8); puffs.throwOne(x, y, z, Math.sin(a) * v, speed * (0.3 + Math.random() * 0.7), Math.cos(a) * v, { ...more, colour: Array.isArray(more.colour) ? more.colour[i % more.colour.length] : more.colour }); } };

export function splashTheNews(race, puffs, chase, watched) {
  for (const n of race.news) {
    if (n.splashed) continue; n.splashed = true;
    const k = n.kart, near = k ? Math.hypot(k.x - watched.x, k.z - watched.z) : 0;
    if (n.what === 'slab') { const p = besideTheLine(race.track.line, n.run.land, n.run.side * HALF_ROAD * 0.2), y = heightAt(p.x, p.z) + 0.5; for (let i = -4; i <= 4; i++) for (const e of [-1, 1]) { const q = { x: p.x + p.tx * e * 4.6 - p.tz * i * 1.5, z: p.z + p.tz * e * 4.6 + p.tx * i * 1.5 }; burst(puffs, q.x, y, q.z, 2, 5, { kind: 'smoke', colour: ['#ffffff', '#fff0cf'], size: 0.9, grow: 2.4, life: 0.8, thick: 0.75 }); } const far = Math.hypot(p.x - watched.x, p.z - watched.z); if (far < 90) chase.jolt(1.1 * (1 - far / 90)); }
    if (n.what === 'spun') { burst(puffs, k.x, heightAt(k.x, k.z) + 1.4, k.z, 12, 8, { kind: 'chip', colour: ['#ffe066', '#ffffff', k.racer.colour], size: 0.2, life: 0.7, fall: 14 }); if (k === watched) chase.jolt(0.8); }
    if (n.what === 'wall') { burst(puffs, k.x, heightAt(k.x, k.z) + 1.2, k.z, 14, 9, { kind: 'chip', colour: ['#fff6df', '#ffd23f'], size: 0.22, life: 0.7, fall: 14 }); if (k === watched) chase.jolt(0.5); }
    if (n.what === 'box' && near < 90) burst(puffs, k.x, heightAt(k.x, k.z) + 1.8, k.z, 10, 7, { kind: 'chip', colour: ['#8a2be2', '#ffd23f', '#ffffff'], size: 0.26, life: 0.5, fall: 10 });
    if (n.what === 'scrape' && near < 60) burst(puffs, k.x, heightAt(k.x, k.z) + 0.8, k.z, 5, 5, { colour: '#ffe066', size: 0.14, life: 0.3, fall: 12 });
    if (n.what === 'lands') burst(puffs, k.x, heightAt(k.x, k.z) + 0.4, k.z, 10, 6, { kind: 'smoke', colour: '#ffffff', size: 0.8, grow: 2.4, life: 0.6 });
    if (n.what === 'finish' && k === watched) burst(puffs, k.x, heightAt(k.x, k.z) + 6, k.z, 170, 14, { colour: ['#e8322e', '#ffcf1a', '#2468e0', '#22c55e', '#ff6fa8', '#ffffff'], kind: 'chip', size: 0.24, life: 2.4, fall: 6 });
  }
}
