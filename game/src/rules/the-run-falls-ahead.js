// A domino run falls along the roadside faster than any kart. Each tile is bigger than the last.
// Whoever is leading cannot tip one: for them the tiles only wobble. Runs belong to the chase.
import { TILE_GAP } from '../tracks/road-measures.js';
import { SLAB_FALL, WAVE_SPEED } from '../tracks/place-the-runs.js';
import { tellEveryone } from '../race/tell-everyone.js';
import { letItTeeter } from './the-last-slab-teeters.js';
import { landTheSlab } from './the-last-slab-lands.js';

export const TILE_FALL = 0.34;       // seconds one tile takes to go over
export const STAYS_DOWN = { slab: 5, bridge: 9 };
export const STANDS_UP = 1.1;

export const secondsToLand = (run) => (run.state === 'falling' ? run.landsAt - run.t : run.state === 'up' ? wholeFall(run, 0) : 0);
export const wholeFall = (run, from) => ((run.tiles.length - from) * TILE_GAP) / WAVE_SPEED + SLAB_FALL;

export function tipTheRun(race, run, from, kart) {
  if (run.state !== 'up') return false;
  if (kart && leaderIsLockedOut(race, kart)) { run.wobble = 1; return false; }
  Object.assign(run, { state: 'falling', t: 0, tippedFrom: from, by: kart, landsAt: wholeFall(run, from), teetered: false });
  if (kart) kart.count.tips++;
  tellEveryone(race, 'tipped', kart, { run });
  return true;
}

export const leaderIsLockedOut = (race, kart) => kart.place === 1 && race.karts.length > 1;

/** How far over one tile is: nought standing, one flat. */
export function tileLean(run, i) {
  if (run.state === 'up') return 0;
  if (run.state === 'down') return i >= run.tippedFrom ? 1 : 0;
  if (run.state === 'rising') return i >= run.tippedFrom ? 1 - Math.min(1, run.t / STANDS_UP) : 0;
  const since = run.t - ((i - run.tippedFrom) * TILE_GAP) / WAVE_SPEED;
  return i < run.tippedFrom || since <= 0 ? 0 : Math.min(1, (since / TILE_FALL) ** 2);
}
export function slabLean(run) {
  if (run.state === 'up') return 0;
  if (run.state === 'down') return 1;
  if (run.state === 'rising') return 1 - Math.min(1, run.t / STANDS_UP);
  const since = run.t - (run.landsAt - SLAB_FALL);
  return since <= 0 ? 0 : Math.min(1, (since / SLAB_FALL) ** 2.2);
}

export function letTheRunsFall(race, dt) {
  for (const run of race.runs) {
    if (run.wobble > 0) run.wobble -= dt * 2;
    if (run.state === 'up') continue;
    run.t += dt;
    if (run.state === 'falling') letItTeeter(race, run);
    if (run.state === 'falling' && run.t >= run.landsAt) { run.state = 'down'; run.t = 0; landTheSlab(race, run); }
    else if (run.state === 'down' && run.t >= (run.opens ? STAYS_DOWN.bridge : STAYS_DOWN.slab) / race.house.standsUp) { run.state = 'rising'; run.t = 0; }
    else if (run.state === 'rising' && run.t >= STANDS_UP) { run.state = 'up'; run.t = 0; run.by = null; tellEveryone(race, 'run-stands', null, { run }); }
  }
}
