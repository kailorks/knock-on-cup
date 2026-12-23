// Puts a track, a field and a clock together. The same seed always gives the same race.
import { HALF_ROAD, LAPS, VERGE } from '../tracks/road-measures.js';
import { whereOnTheLine } from '../tracks/where-on-the-line.js';
import { twelveRacers } from '../racers/twelve-racers.js';
import { seededDice } from '../kit/seeded-dice.js';
import { LIGHTS_SECONDS } from '../rules/start-lights-launch.js';
import { layThePips } from '../rules/pips-on-the-racing-line.js';
import { freshHouse } from '../house-rules/last-place-picks-the-rule.js';
import { lineUpOnTheGrid } from './line-up-on-the-grid.js';

export const PACES = { gentle: { pace: 0.915, boldness: 0.5 }, keen: { pace: 0.975, boldness: 1 }, fierce: { pace: 1.0, boldness: 1.5 } };

function gateOf(track, cut) {
  for (let i = 6; i < cut.line.n; i++) if (Math.abs(whereOnTheLine(track.line, cut.line.x[i], cut.line.z[i]).side) > HALF_ROAD + VERGE + 1.2) return i * cut.line.step;
  return cut.line.length * 0.3;
}

export function setUpARace(track, { player = 'pawn', pace = 'keen', seed = 1, laps = LAPS, alone = false, grid = null } = {}) {
  const dice = seededDice(seed), mode = PACES[pace];
  let field = alone ? twelveRacers.filter((r) => r.key === player) : [...twelveRacers];
  if (!alone) { field = grid ? grid.map((key) => twelveRacers.find((r) => r.key === key)) : field.map((r) => [dice(), r]).sort((a, b) => a[0] - b[0]).map(([, r]) => r); if (!grid) { const me = field.findIndex((r) => r.key === player); const [mine] = field.splice(me, 1); field.splice(7, 0, mine); } }
  const cuts = track.shortcuts.map((c, i) => ({ ...c, kind: i === 0 ? 'wall' : 'bridge', gateAt: gateOf(track, c), away: 0 }));
  const runApexes = new Set(track.runs.map((r) => r.corner?.number));
  const race = {
    track, seed, laps, boldness: mode.boldness, clock: -LIGHTS_SECONDS, news: [], order: [], home: [], things: [], dice, openEnd: 1 + (seed % 6),
    house: freshHouse(), rule: null, dealt: null, ruleLap: 1, usedRules: [], linePips: layThePips(track),
    karts: lineUpOnTheGrid(track, field, player, seed, mode.pace), shortcuts: cuts,
    runs: track.runs.map((r) => ({ ...r, state: 'up', t: 0, tippedFrom: 0, by: null, landsAt: 0 })),
    boxes: alone ? [] : track.boxes.map((b, i) => ({ ...b, lane: i % 4, away: 0 })),
    apexTiles: track.corners.filter((c) => !runApexes.has(c.number)).map((corner) => ({ s: corner.apex, side: corner.way, corner, away: 0 })),
  };
  for (const kart of race.karts) kart.house = race.house;
  race.player = race.karts.find((k) => k.isPlayer);
  race.player.mind.eager = true; // when nobody is at the wheel, the player's kart never passes up a good tile
  race.order = [...race.karts];
  return race;
}
